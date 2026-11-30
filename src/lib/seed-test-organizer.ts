import type { CountryCode, Product } from "./types";

/** West Africa price, in XOF (FCFA). Same number in XAF for Gabon. */
export const TEST_ORGANIZER_PRICE_XOF = 22000;

/** XOF per USD, same default as DEFAULT_CURRENCY_RATES.XOF */
const XOF_PER_USD = 600;

export const TEST_ORGANIZER_ID = "prod-test-organizer-sn";

/** Senegal keeps the original slug; each other market gets a `-xx` suffix. */
const MARKETS: CountryCode[] = ["SN", "BF", "TG", "GA", "BJ"];

// Same photos as the existing storage organizer, plus the animated preview.
const IMAGES = [
  "/products/storage-organizer-after-optimized.webp",
  "/products/storage-organizer-before-optimized.webp",
  "/products/storage-organizer-features-optimized.webp",
  "/products/storage-organizer-foldable-optimized.webp",
  "/products/storage-organizer-stack-optimized.webp",
  "/products/storage-organizer-dimensions-optimized.webp",
  "/products/organizer-demo.gif",
];

function productFor(country: CountryCode): Product {
  const suffix = country.toLowerCase();
  const isSenegal = country === "SN";
  return {
    id: isSenegal ? TEST_ORGANIZER_ID : `prod-test-organizer-${suffix}`,
    slug: isSenegal ? "test-organizer" : `test-organizer-${suffix}`,
    categoryId: `cat-${country}`,
    nameAr: "منظم تخزين تجريبي",
    nameEn: "Test Organizer",
    nameFr: "Organisateur de rangement",
    descriptionAr:
      "<p>منظم تخزين شفاف قابل للطي لترتيب الملابس والبطانيات والألعاب والكتب.</p>",
    descriptionEn:
      "<p>A clear, foldable storage organizer for clothes, blankets, toys and books.</p>",
    descriptionFr:
      "<p>Organisateur de rangement transparent et pliable pour vêtements, couvertures, jouets et livres.</p>",
    detailsAr: [
      "تصميم شفاف لرؤية المحتويات",
      "قابل للطي عند عدم الاستعمال",
      "الدفع عند الاستلام",
    ],
    detailsEn: [
      "Clear sides to see the contents",
      "Folds flat when not in use",
      "Cash on delivery",
    ],
    detailsFr: [
      "Parois transparentes pour voir le contenu",
      "Se plie à plat quand il ne sert pas",
      "Paiement à la livraison",
    ],
    priceUSD: Math.round((TEST_ORGANIZER_PRICE_XOF / XOF_PER_USD) * 100) / 100,
    marketPrices: { [country]: TEST_ORGANIZER_PRICE_XOF },
    availableIn: [country],
    images: IMAGES,
    colors: [],
    customColorEnabled: false,
    inStock: true,
    featured: false,
    rating: 0,
    reviewCount: 0,
    createdAt: "2026-11-29T00:00:00.000Z",
  };
}

export const TEST_ORGANIZER_PRODUCTS: Product[] = MARKETS.map(productFor);
