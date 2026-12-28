import { currencyForCountry } from "./countries";
import { DEFAULT_CURRENCY_RATES } from "./currency";
import { ORGANIZER_REVIEWS } from "./organizer-reviews";
import type { CountryCode, Product, ProductQtyOffer } from "./types";

/** West Africa price of the first offer (2 pieces), in XOF (FCFA). Same number in XAF. */
export const TEST_ORGANIZER_PRICE_XOF = 22000;

/** Price per piece behind that offer: 2 pieces = 22,000, 4 = -10%, 6 = -20%. */
const CFA_UNIT_PRICE = TEST_ORGANIZER_PRICE_XOF / 2;

/** XOF per USD, same default as DEFAULT_CURRENCY_RATES.XOF */
const XOF_PER_USD = 600;

export const TEST_ORGANIZER_ID = "prod-test-organizer-sn";

/** Senegal keeps the original slug; each other market gets a `-xx` suffix. */
const MARKETS: CountryCode[] = [
  "SN",
  "BF",
  "TG",
  "GA",
  "BJ",
  "CI",
  "ML",
  "CM",
  "CG",
  "GN",
  "CD",
  "FR",
  "ZA",
  "ZW",
];

/**
 * Markets that use the 22,000 CFA-franc price (XOF, or XAF for Central Africa).
 * GN, CD and FR have no CFA price: they show the store's own conversion of the
 * USD price into their currency until a local price is set.
 */
const CFA_PRICE_MARKETS: CountryCode[] = [
  "SN",
  "BF",
  "TG",
  "GA",
  "BJ",
  "CI",
  "ML",
  "CM",
  "CG",
];

/**
 * Every market sells a 2 / 4 / 6 piece offer: 2 pieces = no discount,
 * 4 pieces = -10%, 6 pieces = -20%. Guinea and DR Congo have their own unit price.
 */
const UNIT_PRICE_LOCAL: Partial<Record<CountryCode, number>> = {
  GN: 180000, // GNF
  CD: 35250, // CDF
  ZA: 339, // ZAR: 22,000 XOF for 2 pieces = 36.7 USD at 18.5
  ZW: 18, // USD
};

function bundleOffers(country: CountryCode, unit?: number): ProductQtyOffer[] {
  const tiers: { quantity: number; discountPercent: number; popular?: boolean }[] = [
    { quantity: 2, discountPercent: 0, popular: true },
    { quantity: 4, discountPercent: 10 },
    { quantity: 6, discountPercent: 20 },
  ];
  return tiers.map((tier) => ({
    quantity: tier.quantity,
    // No fixed unit (France): the store computes the total from its converted price.
    ...(unit
      ? {
          marketPrices: {
            [country]:
              country === "ZA" || country === "ZW"
                ? Math.round(unit * tier.quantity * (1 - tier.discountPercent / 100))
                : Math.round(
                    unit * tier.quantity * (1 - tier.discountPercent / 100) * 100
                  ) / 100,
          },
        }
      : {}),
    discountPercent: tier.discountPercent || undefined,
    labelAr: tier.quantity === 2 ? "قطعتان" : `${tier.quantity} قطع`,
    labelEn: `${tier.quantity} pieces`,
    labelFr: `${tier.quantity} pièces`,
    popular: tier.popular,
  }));
}

// Same photos as the existing storage organizer, plus the animated preview.
const IMAGES = [
  "/products/storage-organizer-original-fr.gif",
  "/products/storage-organizer-after-fr-optimized.webp",
  "/products/storage-organizer-before-fr-optimized.webp",
  "/products/storage-organizer-features-fr-optimized.webp",
  "/products/storage-organizer-foldable-fr-optimized.webp",
  "/products/storage-organizer-stack-optimized.webp",
  "/products/storage-organizer-dimensions-fr-optimized.webp",
  "/products/organizer-demo-fr.gif",
];

function productFor(country: CountryCode): Product {
  const suffix = country.toLowerCase();
  const rawUnit = UNIT_PRICE_LOCAL[country];
  // The DR Congo price list is in CDF; if the market is priced in USD, convert it.
  const ownUnit =
    rawUnit && country === "CD" && currencyForCountry("CD") === "USD"
      ? Math.round((rawUnit / DEFAULT_CURRENCY_RATES.CDF) * 100) / 100
      : rawUnit;
  const unit = CFA_PRICE_MARKETS.includes(country)
    ? CFA_UNIT_PRICE
    : ownUnit;
  const isSenegal = country === "SN";
  return {
    id: isSenegal ? TEST_ORGANIZER_ID : `prod-test-organizer-${suffix}`,
    slug: isSenegal ? "test-organizer" : `test-organizer-${suffix}`,
    categoryId: `cat-${country}`,
    nameAr: "منظم تخزين تجريبي",
    nameEn: "Transparent Organizer Bag",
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
    landing: {
      headlineAr: "منظم تخزين شفاف قابل للطي",
      headlineEn: "Clear foldable storage organizer",
      headlineFr: "Organisateur de rangement transparent et pliable",
      introAr: "منظم شفاف يرتب خزانتك ويوفر المساحة.",
      introEn: "A clear organizer that tidies your wardrobe and saves space.",
      introFr:
        "Un organisateur transparent qui range vos vêtements, jouets et accessoires, et se plie à plat dès que vous n'en avez plus besoin.",
      sections: [
        {
          image: "/products/storage-organizer-after-fr-optimized.webp",
          titleAr: "رتّب خزانتك",
          titleEn: "A tidy wardrobe, stacked up",
          titleFr: "Une garde-robe ordonnée, rangée en hauteur",
          bodyAr: "كدّس عدة منظمات فوق بعضها لتوفير المساحة.",
          bodyEn:
            "Stack several organizers to save space. Every item stays visible.",
          bodyFr:
            "Empilez plusieurs organisateurs les uns sur les autres pour libérer de la place dans votre placard. Chaque pile reste lisible : les vêtements pliés se voient à travers les parois, sans avoir à tout défaire pour retrouver une pièce.",
        },
        {
          image: "/products/storage-organizer-features-fr-optimized.webp",
          titleAr: "جدران شفافة، كل شيء ظاهر",
          titleEn: "Clear sides, everything visible",
          titleFr: "Parois transparentes, tout est visible",
          bodyAr: "الجدران الشفافة تتيح رؤية المحتوى بنظرة واحدة.",
          bodyEn:
            "The transparent sides show the contents at a glance. Dustproof, roomy, with two handles.",
          bodyFr:
            "Les parois transparentes vous permettent de voir le contenu d'un seul coup d'œil, sans rien sortir ni tout ouvrir. Spacieux et protégé de la poussière, il accueille jouets, vêtements, sacs à main, couvertures et livres, avec deux poignées pour le déplacer facilement.",
        },
        {
          image: "/products/storage-organizer-foldable-fr-optimized.webp",
          titleAr: "قابل للطي، يدخل تحت السرير",
          titleEn: "Folds flat, slides under the bed",
          titleFr: "Pliable, il se glisse sous le lit",
          bodyAr: "عند عدم الاستعمال يُطوى ويُخزَّن تحت السرير بسهولة.",
          bodyEn:
            "When not in use it folds flat and stores easily under a bed, behind a door or in a wardrobe.",
          bodyFr:
            "Quand vous ne l'utilisez pas, il se plie à plat et ne garde presque aucune épaisseur. Il se range ainsi très facilement sous un lit, derrière une porte ou dans un placard, sans encombrer votre chambre.",
        },
        {
          image: "/products/storage-organizer-stack-optimized.webp",
          titleAr: "متين، بمقابض وسحاب",
          titleEn: "Sturdy, with handles and a zip",
          titleFr: "Solide, avec poignées et fermeture zippée",
          bodyAr: "السحاب يحمي المناشف والأغراض والمقابض تسهّل الحمل.",
          bodyEn:
            "The zip protects towels and toiletries and the handles make it easy to carry.",
          bodyFr:
            "La fermeture zippée garde serviettes, linge et produits de toilette bien protégés, et les deux poignées renforcées facilitent le transport. Posez-le dans la salle de bain, le salon ou la chambre pour garder chaque pièce propre et ordonnée.",
        },
        {
          image: "/products/storage-organizer-dimensions-fr-optimized.webp",
          titleAr: "مقاسات عملية",
          titleEn: "Practical dimensions",
          titleFr: "Des dimensions pratiques : 38 × 24 × 32 cm",
          bodyAr: "38 × 24 × 32 سم، مناسب للألعاب والملابس.",
          bodyEn: "38 × 24 × 32 cm, big enough for toys and clothes.",
          bodyFr:
            "Avec ses 38 cm de long, 24 cm de large et 32 cm de haut, il est assez grand pour contenir toute une collection de peluches ou une pile de vêtements. Sa forme rectangulaire s'adapte parfaitement aux étagères et aux coins de pièce.",
        },
      ],
      benefitsAr: [],
      benefitsEn: [],
      benefitsFr: [
        "Parois transparentes : le contenu se voit d'un coup d'œil",
        "Pliable à plat, rangement facile sous un lit",
        "Fermeture zippée et deux poignées renforcées",
        "Paiement à la livraison",
      ],
      faq: [],
      reviews: ORGANIZER_REVIEWS,
    },
    priceUSD: Math.round((CFA_UNIT_PRICE / XOF_PER_USD) * 100) / 100,
    ...(unit ? { marketPrices: { [country]: unit } } : {}),
    qtyOffers: bundleOffers(country, unit),
    availableIn: [country],
    images: IMAGES,
    colors: [],
    customColorEnabled: false,
    // Shoppers see the offer prices only, not a single price under the title.
    hideMainPrice: true,
    // No template reviews: only real buyer reviews may be shown (none yet).
    hideReviews: true,
    inStock: true,
    featured: false,
    rating: 0,
    reviewCount: 0,
    createdAt: "2026-11-29T00:00:00.000Z",
  };
}

export const TEST_ORGANIZER_PRODUCTS: Product[] = MARKETS.map(productFor);
