import { ORGANIZER_REVIEWS } from "./organizer-reviews";
import type { CountryCode, Product, ProductQtyOffer } from "./types";

const MARKETS: CountryCode[] = [
  "KE",
  "TZ",
  "ZM",
  "UG",
  "GH",
  "SS",
  "ZA",
  "ZW",
];

const MARKET_PRICES: Partial<Record<CountryCode, number>> = {
  KE: 1995,
  TZ: 39750,
  ZM: 412.5,
  UG: 65000, // 2 pieces = 130,000 UGX
  GH: 249.5,
  SS: 67500,
  ZA: 285, // ZAR (1,995 KES at the store rate)
  ZW: 15, // USD
};

const IMAGES = [
  "/products/storage-organizer-original.gif",
  "/products/storage-organizer-features-optimized.webp",
  "/products/storage-organizer-stack-optimized.webp",
  "/products/storage-organizer-foldable-optimized.webp",
  "/products/storage-organizer-dimensions-optimized.webp",
  "/products/storage-organizer-before-optimized.webp",
  "/products/storage-organizer-after-optimized.webp",
];

function offersFor(country: CountryCode) {
  if (country === "KE") {
    return [
      {
        quantity: 2,
        marketPrices: { KE: 3990 },
        labelAr: "قطعتان",
        labelEn: "2 pieces",
        labelFr: "2 pièces",
        popular: true,
      },
      {
        quantity: 4,
        marketPrices: { KE: 7180 },
        labelAr: "4 قطع",
        labelEn: "4 pieces",
        labelFr: "4 pièces",
      },
      {
        quantity: 6,
        marketPrices: { KE: 9580 },
        labelAr: "6 قطع",
        labelEn: "6 pieces",
        labelFr: "6 pièces",
      },
    ];
  }

  const offers: ProductQtyOffer[] = [
    {
      quantity: 2,
      labelAr: "قطعتان",
      labelEn: "2 pieces",
      labelFr: "2 pièces",
      popular: true,
    },
    {
      quantity: 4,
      discountPercent: 10,
      labelAr: "4 قطع",
      labelEn: "4 pieces",
      labelFr: "4 pièces",
    },
    {
      quantity: 6,
      discountPercent: 20,
      labelAr: "6 قطع",
      labelEn: "6 pieces",
      labelFr: "6 pièces",
    },
  ];

  return offers;
}

/** Swahili captions under each section, only for the Swahili-speaking markets. */
const SWAHILI_MARKETS: CountryCode[] = ["KE", "TZ"];
const SWAHILI_CAPTIONS = [
  {
    titleSw: "Ona unachohitaji kwa mtazamo mmoja",
    bodySw:
      "Pande wazi zinakusaidia kutambua vitu ulivyohifadhi bila kufungua kila mfuko wala kutafuta kwenye rundo.",
  },
  {
    titleSw: "Ukubwa unaofaa kwa matumizi ya kila siku",
    bodySw:
      "Kwa takriban sentimita 38 × 24 × 32, unaweza kupanga nguo zilizokunjwa, blanketi, vinyago, vitabu na mahitaji mengine ya nyumbani.",
  },
  {
    titleSw: "Unakunjika ukiwa hautumiki",
    bodySw:
      "Ukiwa mtupu, ukunje uwe bapa na uuweke pembeni ili kuokoa nafasi.",
  },
  {
    titleSw: "Kutoka kwenye mrundikano hadi nafasi nadhifu",
    bodySw:
      "Weka vitu vyako pamoja na rahisi kufikia badala ya kuviacha kwenye rundo lisilo nadhifu.",
  },
];
function withSwahiliCaptions<T extends object>(country: CountryCode, sections: T[]): T[] {
  if (!SWAHILI_MARKETS.includes(country)) return sections;
  return sections.map((section, i) => ({ ...section, ...(SWAHILI_CAPTIONS[i] ?? {}) }));
}

function productFor(country: CountryCode): Product {
  const suffix = country.toLowerCase();
  const IMGS = IMAGES;
  return {
    id: `prod-storage-organizer-${suffix}`,
    slug: `clear-view-storage-organizer-${suffix}`,
    categoryId: `cat-${country}`,
    nameAr: "حقيبة تخزين شفافة قابلة للطي",
    nameEn: "Transparent Organizer Bag",
    nameFr: "Sac de rangement transparent",
    descriptionAr:
      "<h3>ترتيب أوضح ومساحة أكثر</h3><p>حقيبة تخزين شفافة بسحّاب ومقابض جانبية لحفظ الملابس والبطانيات والألعاب والكتب. رؤية المحتويات من دون البحث، وتصميم قابل للطي عند عدم الاستعمال.</p>",
    descriptionEn:
      "<h3>A clearer view. A tidier home.</h3><p>Keep clothes, blankets, toys and books together in a clear-view storage organizer. The zip-top design keeps contents contained, while sturdy side handles make it easier to move and the fold-flat shape stores away when not in use.</p>",
    descriptionFr:
      "<h3>Une vue claire. Une maison mieux rangée.</h3><p>Réunissez vêtements, couvertures, jouets et livres dans un sac de rangement transparent. La fermeture zippée garde le contenu en place, les poignées latérales solides facilitent le transport et le sac se plie à plat quand vous ne l'utilisez pas.</p>",
    detailsAr: [
      "تصميم شفاف لرؤية المحتويات بسهولة",
      "سحّاب علوي لإبقاء الأغراض مرتبة",
      "مقابض جانبية للحمل",
      "قابلة للطي عند عدم الاستعمال",
      "مناسبة للملابس والبطانيات والألعاب والكتب",
      "الأبعاد التقريبية: 38 × 24 × 32 سم",
    ],
    detailsEn: [
      "Clear sides make contents easy to see",
      "Zip-top closure helps keep items together",
      "Side handles for carrying",
      "Folds flat for compact storage",
      "For clothes, blankets, toys, books and more",
      "Approximate dimensions: 38 × 24 × 32 cm",
    ],
    detailsFr: [
      "Parois transparentes pour voir facilement le contenu",
      "Fermeture zippée pour garder les affaires ensemble",
      "Poignées latérales pour le transport",
      "Se plie à plat pour un rangement compact",
      "Pour vêtements, couvertures, jouets, livres et plus encore",
      "Dimensions approximatives : 38 × 24 × 32 cm",
    ],
    priceUSD: 15,
    marketPrices: { [country]: MARKET_PRICES[country] },
    availableIn: [country],
    images: IMGS,
    colors: [],
    customColorEnabled: false,
    // Only real buyer reviews are shown; no template reviews or made-up rating.
    hideReviews: true,
    inStock: true,
    featured: true,
    rating: 0,
    reviewCount: 0,
    createdAt: "2026-11-13T00:00:00.000Z",
    qtyOffers: offersFor(country),
    landing: {
      style: "pro",
      headlineAr: "كل شيء في مكانه… وواضح للعين",
      headlineEn: "Less clutter. More room.",
      headlineFr: "Moins de désordre. Plus de place.",
      introAr:
        "نظّم الملابس والأغطية والألعاب والكتب في حقيبة شفافة واحدة. تصميم بسحّاب ومقابض عملية وقابلة للطي لتوفير المساحة عند عدم الحاجة إليها.",
      introEn:
        "Bring everyday essentials together in one clear-view organizer. Store clothing, blankets, toys or books, see what is inside at a glance, and fold the bag flat when you need the space back.",
      introFr:
        "Réunissez vos affaires du quotidien dans un seul sac transparent. Rangez vêtements, couvertures, jouets ou livres, voyez le contenu d'un coup d'œil et pliez le sac à plat quand vous voulez récupérer de la place.",
      highlights: [
        {
          icon: "light",
          titleAr: "محتويات واضحة",
          titleEn: "See what's inside",
          titleFr: "Contenu bien visible",
        },
        {
          icon: "package",
          titleAr: "تخزين متعدد الاستعمالات",
          titleEn: "Versatile storage",
          titleFr: "Rangement polyvalent",
        },
        {
          icon: "feather",
          titleAr: "قابلة للطي",
          titleEn: "Folds flat",
          titleFr: "Se plie à plat",
        },
        {
          icon: "ruler",
          titleAr: "مقابض جانبية",
          titleEn: "Easy-carry handles",
          titleFr: "Poignées faciles à porter",
        },
      ],
      sections: withSwahiliCaptions(country, [
        {
          titleAr: "شوف المحتويات بسرعة",
          titleEn: "Find what you need at a glance",
          titleFr: "Trouvez ce qu'il vous faut d'un coup d'œil",
          bodyAr:
            "الجوانب الشفافة كتخليك تشوف شنو داخل الحقيبة بلا ما تحلها ولا تقلب على أغراضك.",
          bodyEn:
            "The clear sides make it easy to identify stored items without opening every bag or searching through a pile.",
          bodyFr:
            "Les parois transparentes permettent d'identifier les affaires rangées sans ouvrir chaque sac ni fouiller dans un tas.",
          image: IMGS[1],
        },
        {
          titleAr: "حجم عملي للاستعمال اليومي",
          titleEn: "A useful size for everyday storage",
          titleFr: "Une taille pratique pour le rangement du quotidien",
          bodyAr:
            "الأبعاد التقريبية 38 × 24 × 32 سم كتخليها مناسبة للملابس والبطانيات والألعاب والكتب.",
          bodyEn:
            "At approximately 38 × 24 × 32 cm, it can organize folded clothes, blankets, toys, books and other household essentials.",
          bodyFr:
            "Avec environ 38 × 24 × 32 cm, il permet de ranger des vêtements pliés, des couvertures, des jouets, des livres et d'autres affaires de la maison.",
          image: IMGS[4],
        },
        {
          titleAr: "تطوى ملي ما كتحتاجهاش",
          titleEn: "Folds flat when not in use",
          titleFr: "Se plie à plat quand on ne l'utilise pas",
          bodyAr:
            "منين تفرغها، طويها وخزنها بسهولة باش ما تاخدش مساحة زايدة.",
          bodyEn:
            "When the organizer is empty, fold it flat and tuck it away to save storage space.",
          bodyFr:
            "Quand le sac est vide, pliez-le à plat et rangez-le pour gagner de la place.",
          image: IMGS[3],
        },
        {
          titleAr: "ترتيب أسهل من الفوضى",
          titleEn: "From clutter to a tidier space",
          titleFr: "Du désordre à un espace bien rangé",
          bodyAr:
            "جمع أغراضك في مكان واحد وخليها باينة وساهلة الوصول.",
          bodyEn:
            "Keep belongings together and easy to reach instead of leaving them in an untidy pile.",
          bodyFr:
            "Gardez vos affaires réunies et faciles à atteindre, au lieu de les laisser en tas.",
          image: IMGS[2],
        },
      ]),
      benefitsAr: [
        "شفافة لرؤية المحتويات",
        "سحّاب علوي ومقابض جانبية",
        "قابلة للطي لتوفير المساحة",
        "للملابس والبطانيات والألعاب والكتب",
      ],
      benefitsEn: [
        "Clear sides for easy visibility",
        "Zip-top closure and side handles",
        "Fold-flat design saves space",
        "For clothes, blankets, toys and books",
      ],
      benefitsFr: [
        "Parois transparentes pour tout voir",
        "Fermeture zippée et poignées latérales",
        "Se plie à plat pour gagner de la place",
        "Pour vêtements, couvertures, jouets et livres",
      ],
      beforeImage: IMGS[5],
      afterImage: IMGS[6],
      faq: [
        {
          questionAr: "شنو نقدر نخزن فيها؟",
          questionEn: "What can I store in it?",
          questionFr: "Que puis-je y ranger ?",
          answerAr:
            "تقدر تستعملها للملابس والبطانيات والألعاب والكتب وأغراض البيت الأخرى.",
          answerEn:
            "Use it for folded clothes, blankets, toys, books and other household essentials.",
          answerFr:
            "Utilisez-le pour des vêtements pliés, des couvertures, des jouets, des livres et d'autres affaires de la maison.",
        },
        {
          questionAr: "واش نقدر نطويها؟",
          questionEn: "Can I fold it away?",
          questionFr: "Puis-je le plier pour le ranger ?",
          answerAr: "نعم، كتطوى بشكل مسطح ملي ما كتكونش مستعملة.",
          answerEn:
            "Yes. Fold it flat for compact storage when it is not in use.",
          answerFr:
            "Oui. Pliez-le à plat pour un rangement compact quand vous ne l'utilisez pas.",
        },
        {
          questionAr: "شنو الأبعاد ديالها؟",
          questionEn: "What are the dimensions?",
          questionFr: "Quelles sont les dimensions ?",
          answerAr: "الأبعاد التقريبية هي 38 × 24 × 32 سم.",
          answerEn: "The approximate dimensions are 38 × 24 × 32 cm.",
          answerFr: "Les dimensions approximatives sont de 38 × 24 × 32 cm.",
        },
      ],
      reviews: ORGANIZER_REVIEWS,
    },
  };
}

export const STORAGE_ORGANIZER_PRODUCTS: Product[] = MARKETS.map(productFor);
