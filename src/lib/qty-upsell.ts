import { currencyForCountry, usesLatamThreeQtyPacks } from "./countries";
import { convertToUSD, getCurrency } from "./currency";
import { getProductLocalPrice, getProductPriceUSD } from "./pricing";
import type { CountryCode, Locale, Product, ProductQtyOffer } from "./types";

export type ResolvedQtyOffer = {
  quantity: number;
  cartQuantity?: number;
  totalLocal: number;
  fullPriceLocal: number;
  unitLocal: number;
  savePercent: number;
  labelAr: string;
  labelEn: string;
  labelFr: string;
  codLabelEs?: string;
  popular: boolean;
};

const DEFAULT_TIERS: Pick<
  ProductQtyOffer,
  "quantity" | "discountPercent" | "popular"
>[] = [
  { quantity: 1, discountPercent: 0 },
  { quantity: 2, discountPercent: 5, popular: true },
  { quantity: 3, discountPercent: 10 },
];

/** COD LATAM: always 1 / 2 / 3 pieces when upsell is on. */
export const LATAM_COD_QTY_TIERS: ProductQtyOffer[] = [
  { quantity: 1, discountPercent: 0 },
  { quantity: 2, discountPercent: 10, popular: true },
  { quantity: 3, discountPercent: 15 },
];

export function withLatamThreeQtyOffers(
  offers: ProductQtyOffer[] | undefined
): ProductQtyOffer[] {
  const byQty = new Map((offers ?? []).map((o) => [o.quantity, o]));
  return LATAM_COD_QTY_TIERS.map((tier) => byQty.get(tier.quantity) ?? { ...tier });
}

function tierTotalLocal(
  product: Product,
  country: CountryCode,
  offer: ProductQtyOffer
): number {
  const custom = offer.marketPrices?.[country];
  if (typeof custom === "number" && custom >= 0) return custom;

  const unit = getProductLocalPrice(product, country);
  const base = unit * offer.quantity;
  const pct = offer.discountPercent ?? 0;
  if (pct > 0) {
    return Math.round(base * (1 - pct / 100) * 100) / 100;
  }
  return Math.round(base * 100) / 100;
}

/** Quantity upsell tiers for the same product (defaults: 1 / 2 / 3 pcs). */
export function getProductQtyOffers(
  product: Product,
  country: CountryCode,
  locale: Locale
): ResolvedQtyOffer[] {
  const unit = getProductLocalPrice(product, country);
  const configured: ProductQtyOffer[] = usesLatamThreeQtyPacks(country)
    ? withLatamThreeQtyOffers(product.qtyOffers)
    : product.qtyOffers?.length
      ? [...product.qtyOffers].sort((a, b) => a.quantity - b.quantity)
      : DEFAULT_TIERS.map((t) => ({ ...t }));
  const isBundleSelection = configured.some(
    (offer) => typeof offer.cartQuantity === "number"
  );

  return configured.map((offer) => {
    const totalLocal = tierTotalLocal(product, country, offer);
    const fullPrice = isBundleSelection ? totalLocal : unit * offer.quantity;
    const savePercent =
      fullPrice > totalLocal
        ? Math.round(((fullPrice - totalLocal) / fullPrice) * 100)
        : 0;

    const qtyLabel =
      locale === "ar"
        ? offer.quantity === 1
          ? "قطعة واحدة"
          : `${offer.quantity} قطع`
        : locale === "fr"
          ? offer.quantity === 1
            ? "1 pièce"
            : `${offer.quantity} pièces`
          : offer.quantity === 1
            ? "1 piece"
            : `${offer.quantity} pieces`;

    return {
      quantity: offer.quantity,
      cartQuantity: offer.cartQuantity,
      totalLocal,
      fullPriceLocal: fullPrice,
      unitLocal:
        Math.round((totalLocal / (offer.cartQuantity ?? offer.quantity)) * 100) /
        100,
      savePercent,
      labelAr: offer.labelAr?.trim() || qtyLabel,
      labelEn: offer.labelEn?.trim() || qtyLabel,
      labelFr: offer.labelFr?.trim() || qtyLabel,
      codLabelEs: offer.codLabelEs?.trim() || undefined,
      popular: Boolean(offer.popular),
    };
  });
}

export function lineTotalUSDForQty(
  product: Product,
  country: CountryCode,
  quantity: number
): number {
  const offers = getProductQtyOffers(product, country, "en");
  const match = offers.find((o) => o.quantity === quantity);
  const local =
    match?.totalLocal ?? getProductLocalPrice(product, country) * quantity;
  const currency = currencyForCountry(country);
  return convertToUSD(local, currency);
}

export function cartItemLineUSD(
  product: Product,
  country: CountryCode,
  item: { quantity: number; lineTotalUSD?: number }
): number {
  if (typeof item.lineTotalUSD === "number" && item.lineTotalUSD >= 0) {
    return item.lineTotalUSD;
  }
  return getProductPriceUSD(product, country) * item.quantity;
}

export function cartItemLineLocal(
  product: Product,
  country: CountryCode,
  item: { quantity: number; lineTotalUSD?: number }
): number {
  if (typeof item.lineTotalUSD === "number" && item.lineTotalUSD >= 0) {
    const currency = currencyForCountry(country);
    const rate = getCurrency(currency).rate || 1;
    return item.lineTotalUSD * rate;
  }
  return getProductLocalPrice(product, country) * item.quantity;
}

/**
 * Quantity packs show by default in every market. Old catalogs stored false
 * on every product — ignore that unless the merchant flipped the admin switch
 * (qtyUpsellLocked).
 */
export function isCodQtyUpsellEnabled(
  product: Product | undefined,
  _country?: string
): boolean {
  if (!product) return false;
  if (product.qtyUpsellLocked === true && product.qtyUpsellEnabled === false) {
    return false;
  }
  return true;
}

/**
 * COD pack radios: all Latam Spanish markets show 3 tiers (1/2/3);
 * other markets keep 2 (1/2). When upsell is off, only qty 1.
 */
export function selectCodQtyPacks(
  offers: ResolvedQtyOffer[],
  country: string,
  upsellEnabled = false
): ResolvedQtyOffer[] {
  if (!upsellEnabled) {
    const one = offers.find((o) => o.quantity === 1);
    return one ? [one] : offers.slice(0, 1);
  }
  if (usesLatamThreeQtyPacks(country)) {
    const packs = [1, 2, 3]
      .map((qty) => offers.find((o) => o.quantity === qty))
      .filter((o): o is ResolvedQtyOffer => Boolean(o));
    return packs.length ? packs : offers.slice(0, 3);
  }
  const wanted = offers.filter((o) => o.quantity === 1 || o.quantity === 2);
  if (wanted.length) return wanted.slice(0, 2);
  return offers.slice(0, 2);
}
