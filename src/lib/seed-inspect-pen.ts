import {
  INSPECT_PEN_COUNTRIES,
  INSPECT_PEN_ID,
  COVER_PHOTO,
  MAIN_PHOTO,
  MEDIA,
  getCopy,
  resolveMarket,
  toUSD,
} from "@/components/inspect-pen/market";
import type { CountryCode, Product } from "./types";

/**
 * Catalog entries for the standalone /inspect-pen page, one per country it sells in, so the
 * product shows in the shop and the admin. The shop card opens /inspect-pen (see redirects in
 * next.config.ts). Orders always send INSPECT_PEN_ID, which routes them to the product's own sheet.
 */
const FR = getCopy("fr");
const EN = getCopy("en");

function productFor(code: CountryCode): Product {
  const m = resolveMarket(code);
  const suffix = code.toLowerCase();
  return {
    id: `${INSPECT_PEN_ID}-${suffix}`,
    slug: `inspect-pen-${suffix}`,
    categoryId: `cat-${code}`,
    nameAr: "قلم فحص LED تلسكوبي",
    nameEn: "InspectPro telescopic LED inspection pen",
    nameFr: "InspectPro, stylo d'inspection LED télescopique",
    descriptionAr: `<p>${EN.hero.subtitle}</p>`,
    descriptionEn: `<p>${EN.hero.subtitle}</p>`,
    descriptionFr: `<p>${FR.hero.subtitle}</p>`,
    detailsAr: EN.benefits.bullets,
    detailsEn: EN.benefits.bullets,
    detailsFr: FR.benefits.bullets,
    priceUSD: toUSD(m.price, m),
    marketPrices: { [code]: m.price },
    availableIn: [code],
    images: [MAIN_PHOTO[m.lang], ...MEDIA.photos],
    coverImage: COVER_PHOTO[m.lang],
    colors: [],
    customColorEnabled: false,
    hideReviews: true,
    inStock: true,
    featured: false,
    rating: 0,
    reviewCount: 0,
    createdAt: "2026-12-27T00:00:00.000Z",
  };
}

export const INSPECT_PEN_PRODUCTS: Product[] = INSPECT_PEN_COUNTRIES.map(productFor);
