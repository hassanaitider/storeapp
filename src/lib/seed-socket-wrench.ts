import {
  MARKETS,
  SOCKET_WRENCH_ID,
  priceUSD,
} from "@/components/socket-wrench/market";
import type { CountryCode, Product, ProductQtyOffer } from "./types";

/**
 * Catalog entries for the standalone /socket-wrench landing page, one per
 * country it sells in, so they are listed under each country section of the
 * admin. Prices come from MARKETS (the single price list of that page).
 *
 * Senegal keeps the base id (the one the order form sends); the other markets
 * get a `-xx` suffix. All of them are `storeHidden`: they never appear in the
 * public storefront, which only reaches this product through /socket-wrench.
 */
const MARKET_CODES = Object.keys(MARKETS) as CountryCode[];

function offerFor(code: CountryCode, quantity: number): ProductQtyOffer {
  return {
    quantity,
    marketPrices: { [code]: MARKETS[code].packs[quantity - 1].price },
    labelAr:
      quantity === 1 ? "قطعة" : quantity === 2 ? "قطعتان" : `${quantity} قطع`,
    labelEn: quantity === 1 ? "1 piece" : `${quantity} pieces`,
    labelFr: quantity === 1 ? "1 pièce" : `${quantity} pièces`,
    popular: quantity === 2,
  };
}

function productFor(code: CountryCode): Product {
  const market = MARKETS[code];
  const suffix = code.toLowerCase();
  const isBase = code === "SN";
  return {
    id: isBase ? SOCKET_WRENCH_ID : `${SOCKET_WRENCH_ID}-${suffix}`,
    slug: isBase
      ? "multi-function-universal-socket-wrench-tool"
      : `multi-function-universal-socket-wrench-tool-${suffix}`,
    categoryId: `cat-${code}`,
    nameAr: "مفتاح ربط شامل متعدد الوظائف",
    nameEn: "Multi-function universal socket wrench",
    nameFr: "Clé à douille universelle multifonction",
    descriptionAr: "<p>مفتاح ربط شامل يناسب جميع المقاسات.</p>",
    descriptionEn:
      "<p>One universal socket wrench that fits every size. Sold on the /socket-wrench landing page.</p>",
    descriptionFr:
      "<p>Une seule clé à douille universelle pour toutes les tailles. Vendue via la page /socket-wrench.</p>",
    detailsAr: ["الدفع عند الاستلام"],
    detailsEn: ["Cash on delivery"],
    detailsFr: ["Paiement à la livraison"],
    priceUSD: priceUSD(market, market.packs[0].price),
    marketPrices: { [code]: market.packs[0].price },
    qtyOffers: [1, 2, 3].map((q) => offerFor(code, q)),
    availableIn: [code],
    images: ["/products/socket-wrench-solution-1-hd.webp"],
    colors: [],
    customColorEnabled: false,
    hideReviews: true,
    storeHidden: true,
    inStock: true,
    featured: false,
    rating: 0,
    reviewCount: 0,
    createdAt: "2026-12-01T00:00:00.000Z",
  };
}

export const SOCKET_WRENCH_PRODUCTS: Product[] = MARKET_CODES.map(productFor);
