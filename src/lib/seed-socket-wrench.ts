import {
  MARKETS,
  SOCKET_WRENCH_ID,
} from "@/components/socket-wrench/market";
import type { CountryCode, Product, ProductQtyOffer } from "./types";

/**
 * Catalog entry for the standalone /socket-wrench landing page, so its orders
 * resolve to a real product in the admin. Prices come from MARKETS (the single
 * price list of that page).
 *
 * Deliberately hidden from the storefront: no `availableIn` and a category that
 * is not a country, so isProductAvailableIn() is false everywhere. The landing
 * page itself is served by /socket-wrench, not by the shop.
 */
const codes = Object.keys(MARKETS) as CountryCode[];

function offerFor(quantity: number): ProductQtyOffer {
  const marketPrices: Partial<Record<CountryCode, number>> = {};
  for (const code of codes) {
    marketPrices[code] = MARKETS[code].packs[quantity - 1].price;
  }
  return {
    quantity,
    marketPrices,
    labelAr: quantity === 1 ? "قطعة" : quantity === 2 ? "قطعتان" : `${quantity} قطع`,
    labelEn: quantity === 1 ? "1 piece" : `${quantity} pieces`,
    labelFr: quantity === 1 ? "1 pièce" : `${quantity} pièces`,
    popular: quantity === 2,
  };
}

const unitPrices: Partial<Record<CountryCode, number>> = {};
for (const code of codes) unitPrices[code] = MARKETS[code].packs[0].price;

export const SOCKET_WRENCH_PRODUCTS: Product[] = [
  {
    id: SOCKET_WRENCH_ID,
    slug: "multi-function-universal-socket-wrench-tool",
    categoryId: "cat-socket-wrench",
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
    // Fallback in USD: Senegal 1-piece price (25,500 XOF at 600 XOF/USD)
    priceUSD: 42.5,
    marketPrices: unitPrices,
    qtyOffers: [1, 2, 3].map(offerFor),
    images: ["/products/socket-wrench-solution-1-hd.webp"],
    colors: [],
    customColorEnabled: false,
    hideReviews: true,
    inStock: true,
    featured: false,
    rating: 0,
    reviewCount: 0,
    createdAt: "2026-12-01T00:00:00.000Z",
  },
];
