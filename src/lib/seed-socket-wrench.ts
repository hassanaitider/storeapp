import {
  MARKETS,
  SOCKET_WRENCH_ID,
  getCopy,
  priceUSD,
} from "@/components/socket-wrench/market";
import type {
  CountryCode,
  Product,
  ProductLanding,
  ProductQtyOffer,
} from "./types";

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

/**
 * Page content reused as-is from the landing page copy (FR / EN / SW), so the
 * admin product carries the same images, titles and texts as /socket-wrench.
 */
const FR = getCopy("fr");
const EN = getCopy("en");
const SW = getCopy("sw");

const GALLERY = [
  FR.solutionImage,
  ...FR.problemImages,
  FR.uses,
  FR.demo,
  FR.compareBefore,
  FR.compareAfter,
].map((i) => i.src);

const SECTION_COUNT = FR.problemImages.length + 2; // problems + solution + uses
function sectionOf(c: typeof FR, i: number) {
  const list = [...c.problemImages, c.solutionImage, c.uses];
  return list[i] ?? list[0];
}

const LANDING: ProductLanding = {
  headlineAr: EN.hook,
  headlineEn: EN.hook,
  headlineFr: FR.hook,
  introAr: EN.tagline,
  introEn: EN.tagline,
  introFr: FR.tagline,
  sections: Array.from({ length: SECTION_COUNT }, (_, i) => {
    const fr = sectionOf(FR, i);
    const en = sectionOf(EN, i);
    const sw = sectionOf(SW, i);
    return {
      image: fr.src,
      titleAr: en.title ?? "",
      titleEn: en.title ?? "",
      titleFr: fr.title ?? "",
      titleSw: sw.title ?? "",
      bodyAr: en.text ?? "",
      bodyEn: en.text ?? "",
      bodyFr: fr.text ?? "",
      bodySw: sw.text ?? "",
    };
  }),
  benefitsAr: EN.benefits.map((b) => `${b.title}: ${b.text}`),
  benefitsEn: EN.benefits.map((b) => `${b.title}: ${b.text}`),
  benefitsFr: FR.benefits.map((b) => `${b.title} : ${b.text}`),
  faq: [],
};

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
    descriptionEn: `<p>${EN.tagline}</p>`,
    descriptionFr: `<p>${FR.tagline}</p>`,
    detailsAr: EN.benefits.map((b) => b.title),
    detailsEn: EN.benefits.map((b) => b.title),
    detailsFr: FR.benefits.map((b) => b.title),
    landing: LANDING,
    priceUSD: priceUSD(market, market.packs[0].price),
    marketPrices: { [code]: market.packs[0].price },
    qtyOffers: [1, 2, 3].map((q) => offerFor(code, q)),
    availableIn: [code],
    images: GALLERY,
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
