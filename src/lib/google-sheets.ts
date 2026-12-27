import { getCountry } from "./countries";
import { convertFromUSD } from "./currency";
import type { Order } from "./types";

/**
 * Sends every order to a Google Apps Script Web App (a webhook that writes to a
 * Google Sheet). No Google Cloud credentials are needed.
 *
 *  GOOGLE_SHEETS_WEBHOOK_URL  the Web App URL (https://script.google.com/macros/s/.../exec)
 *
 * The script (docs/google-sheets-webhook.gs) routes each order to its country tab
 * ("SN - Senegal", ...) and to "All orders", creating tabs and headers on demand.
 * Nothing here ever throws: a Sheets problem must never fail an order.
 */

const ALL_ORDERS_TAB = "All orders";

export const ORDER_SHEET_HEADERS = [
  "Date (UTC)",
  "Order ID",
  "Country code",
  "Country",
  "Customer",
  "Phone",
  "City",
  "State / region",
  "Address",
  "Neighborhood / district",
  "Postal code",
  "Notes",
  "Products",
  "Pieces",
  "Total (local)",
  "Currency",
  "Total (USD)",
  "Status",
  "Language",
  "Payment",
];
const WEBHOOK_TIMEOUT_MS = 15000;

const COUNTRY_ENV_ALIASES: Record<string, string> = { CI: "CIV", ZM: "ZMB" };
/** Countries whose script expects exactly the 8 ColiSwift keys. */
const EXACT_KEYS_COUNTRIES = new Set(["CI", "ZM"]);

/** Products with their OWN order sheet: product id -> env var holding that sheet's webhook URL. */
const PRODUCT_WEBHOOK_ENV: Record<string, string> = {
  "inspectpro-led-inspection-pen": "GOOGLE_SHEETS_WEBHOOK_URL_INSPECT",
};

/** Webhook URL of the product's own sheet, when the order has such a product and the env var is set. */
export function readProductWebhookUrl(
  productIds: string[],
  env: Record<string, string | undefined> = process.env
): string | null {
  for (const id of productIds) {
    const name = PRODUCT_WEBHOOK_ENV[id];
    const url = name ? env[name]?.trim() : undefined;
    if (url && /^https:\/\//.test(url)) return url;
  }
  return null;
}

export function readWebhookUrl(
  env: Record<string, string | undefined> = process.env,
  country?: string
): string | null {
  // A country with its own sheet (GOOGLE_SHEETS_WEBHOOK_URL_TZ, ...) goes there only.
  const cc = country?.toUpperCase();
  const own = cc
    ? (
        env[`GOOGLE_SHEETS_WEBHOOK_URL_${cc}`] ||
        // Also accepted under the 3-letter names: Côte d'Ivoire _CIV, Zambia _ZMB.
        (COUNTRY_ENV_ALIASES[cc]
          ? env[`GOOGLE_SHEETS_WEBHOOK_URL_${COUNTRY_ENV_ALIASES[cc]}`]
          : undefined)
      )?.trim()
    : undefined;
  const url = own || env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  return url && /^https:\/\//.test(url) ? url : null;
}

/** Sheet tab names: max 100 chars, none of [ ] * ? : / \ */
export function tabNameForCountry(code: string): string {
  const info = getCountry(code);
  const name = `${info.code} - ${info.nameEn}`.replace(/[\[\]*?:/\\]/g, " ");
  return name.slice(0, 100).trim();
}

type NameLookup = (productId: string) => string | undefined;

/** Product names written in the sheet instead of the catalog name. */
export const TRANSPARENT_BAG_NAME = "Transparent Organizer Bag";

/**
 * The French-market organizer page is stored as "Test Organizer" (prod-test-organizer-xx):
 * never send that test name, it is the transparent organizer bag.
 */
function sheetProductName(id: string): string | undefined {
  if (/^prod-test-organizer-/i.test(id)) return TRANSPARENT_BAG_NAME;
  return SHEET_PRODUCT_NAMES[id];
}

export const SHEET_PRODUCT_NAMES: Record<string, string> = {
  // Tanzania: the transparent bag is called "Bag transparent" in the sheet.
  "prod-storage-organizer-tz": "Bag transparent",
  "inspectpro-led-inspection-pen": "InspectPro LED Inspection Pen",
};

async function seedNameLookup(): Promise<NameLookup> {
  try {
    const { SEED_PRODUCTS } = await import("./seed");
    const byId = new Map(SEED_PRODUCTS.map((p) => [p.id, p.nameEn || p.nameFr || p.nameAr]));
    return (id) => sheetProductName(id) ?? byId.get(id);
  } catch {
    return (id) => sheetProductName(id);
  }
}

/** One spreadsheet row for an order (exported for tests). */
export function orderToRow(
  order: Order,
  productName: NameLookup = (id) => sheetProductName(id)
) {
  const c = order.customer;
  const country = getCountry(order.country);
  const pieces = order.items.reduce((n, i) => n + i.quantity, 0);
  const localTotal = Math.round(convertFromUSD(order.totalUSD, order.currency) * 100) / 100;
  const products = order.items
    .map((i) => `${productName(i.productId) ?? i.productId} × ${i.quantity}`)
    .join("; ");
  return [
    order.createdAt,
    order.id,
    order.country,
    country.nameEn,
    c.name,
    c.phone,
    c.city,
    c.state ?? "",
    c.address,
    [c.neighborhood, c.district].filter(Boolean).join(" / "),
    c.postalCode ?? "",
    c.notes ?? "",
    products,
    pieces,
    localTotal,
    order.currency,
    Math.round(order.totalUSD * 100) / 100,
    order.status,
    order.locale,
    order.paymentMethod,
  ];
}

/** Posts the order to the Apps Script webhook. Never throws. */
export async function appendOrderToSheet(order: Order): Promise<boolean> {
  // A product with its own sheet goes there only (general payload, never the country scripts).
  const productUrl = readProductWebhookUrl(order.items.map((i) => i.productId));
  const url = productUrl ?? readWebhookUrl(process.env, order.country);
  if (!url) return false;
  const countryScript = !productUrl;
  try {
    const nameOf = await seedNameLookup();
    const row = orderToRow(order, nameOf);
    // Plain product name(s), without the "× quantity" suffix of the sheet row.
    const productNames = Array.from(
      new Set(order.items.map((i) => nameOf(i.productId) ?? i.productId))
    ).join("; ");
    const generalPayload = {
      headers: ORDER_SHEET_HEADERS,
      row,
      tab: tabNameForCountry(order.country),
      allOrdersTab: ALL_ORDERS_TAB,
      // Flat fields, for scripts that prefer named values.
      timestamp: order.createdAt,
      orderId: order.id,
      country: order.country,
      countryName: getCountry(order.country).nameEn,
      productName: row[12],
      store: "cargolf.net",
      quantity: row[13],
      totalPrice: row[14],
      currency: order.currency,
      customerName: order.customer.name,
      phone: order.customer.phone,
      city: order.customer.city,
      address: order.customer.address,
    };
    // Côte d'Ivoire and Zambia scripts expect exactly these keys.
    const payload =
      !countryScript
        ? generalPayload
        : order.country === "CI"
        ? {
            // ColiSwift CIV template, columns A→K in this exact order.
            external_id: order.id,
            product_reference: "TRA-YLIB",
            customer_name: order.customer.name,
            customer_phone: order.customer.phone,
            customer_address: [order.customer.city, order.customer.address]
              .filter(Boolean)
              .join(", "),
            // XOF has no decimals: whole francs only (22000, never 22002.x).
            price: Math.round(Number(row[14])),
            country: "Côte d'Ivoire",
            quantity: row[13],
            variant: "",
            variants_sku: "",
            status: "Sent",
          }
        : EXACT_KEYS_COUNTRIES.has(order.country)
        ? {
            order_id: order.id,
            product_sku: productNames,
            customer_name: order.customer.name,
            phone: order.customer.phone,
            city: order.customer.city,
            address: order.customer.address,
            quantity: row[13],
            price: row[14],
          }
        : generalPayload;
    const post = async (body: object) => {
      const res = await fetch(url, {
        method: "POST",
        // text/plain avoids a CORS preflight; Apps Script reads the raw body.
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(body),
        redirect: "follow",
        signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
      });
      const text = await res.text();
      return {
        ok: res.ok && /"status"\s*:\s*"success"/.test(text),
        retryable: res.status >= 500 || (res.ok && /"status"\s*:\s*"error"/.test(text)),
        detail: `${res.status} ${text.slice(0, 200)}`,
      };
    };

    let result = await post(payload);
    if (!result.ok && result.retryable && countryScript && EXACT_KEYS_COUNTRIES.has(order.country)) {
      // The script reported an error (nothing written): try once more and tell it
      // that the first send failed.
      result = await post({ ...payload, coliswift_sent: false });
    }
    if (countryScript && EXACT_KEYS_COUNTRIES.has(order.country)) {
      console.log("coliswift_sent", order.id, order.country, result.ok);
    }
    if (!result.ok) throw new Error(`webhook ${result.detail}`);
    return true;
  } catch (err) {
    console.error("google sheets order export failed", order.id, err);
    return false;
  }
}
