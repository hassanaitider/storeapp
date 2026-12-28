import { currencyForCountry } from "./countries";
import { DEFAULT_CURRENCY_RATES, retailRound } from "./currency";
import type { Product } from "./types";

const AFRICAN_MARKETS = [
  "KE",
  "UG",
  "TZ",
  "ZM",
  "CM",
  "SN",
  "ML",
  "GN",
  "CI",
  "CD",
  "CG",
  "GH",
  "SS",
  "ZA",
  "ZW",
] as const;

const FRENCH_CHOPPER_MARKETS: readonly string[] = ["SN", "ML", "GN", "CI", "CD", "CG"];

const IMAGES = [
  "/products/electric-vegetable-chopper-4in1.webp",
  "/products/electric-vegetable-chopper-hero.webp",
  "/products/electric-vegetable-chopper-kit.webp",
  "/products/electric-vegetable-chopper-cleaning.webp",
  "/products/electric-vegetable-chopper-accessories.webp",
  "/products/electric-vegetable-chopper-uses.webp",
  "/products/electric-vegetable-chopper-main.webp",
];

const MOROCCO_CHOPPER: Product = {
    id: "prod-electric-vegetable-chopper-ma",
    slug: "electric-vegetable-chopper-ma",
    categoryId: "cat-MA",
    availableIn: ["MA"],
    nameAr: "قطاعة الخضر الكهربائية 4 في 1",
    nameEn: "4-in-1 Electric Vegetable Chopper",
    descriptionAr:
      "قطّعي الخضر والبصل والثوم بسهولة، وصبيهم مباشرة فالطبق. اختاري قطّاعة وحدة أو جوج أو ثلاثة، ابتداءً من 199 درهم.",
    descriptionEn:
      "Chop vegetables, onion and garlic with less prep, then serve them straight to the plate. Choose one, two, or three choppers, starting at 199 MAD.",
    detailsAr: [
      "تقطيع سريع للخضر ومكونات الوجبات اليومية",
      "قطّاعة كهربائية 4 في 1 لتحضير مكونات مختلفة",
      "وعاء شفاف باش تشوفي المكونات أثناء التحضير",
      "تصميم لاسلكي قابل للشحن مع كابل مرفق",
      "فرشاة ومكونات قابلة للفك لتسهيل التنظيف",
    ],
    detailsEn: [
      "Quick chopping for vegetables and everyday meal prep",
      "Versatile 4-in-1 electric chopper for everyday meal prep",
      "Transparent bowl to see ingredients while preparing",
      "Rechargeable cordless design with cable included",
      "Removable parts and a brush for easier cleaning",
    ],
    priceUSD: 20,
    marketPrices: { MA: 199 },
    images: IMAGES,
    coverImage: IMAGES[0],
    colors: [
      {
        id: "green",
        nameAr: "أخضر",
        nameEn: "Vert",
        hex: "#b8d5ae",
      },
      {
        id: "blue",
        nameAr: "أزرق",
        nameEn: "Bleu",
        hex: "#8bb9d8",
      },
    ],
    customColorEnabled: false,
    qtyUpsellLocked: true,
    qtyUpsellEnabled: true,
    qtyOfferTitleAr: "اختاري شحال من قطّاعة بغيتي",
    qtyOfferTitleEn: "Choose how many choppers you want",
    qtyOfferHintAr: "اختاري قطّاعة وحدة أو جوج أو ثلاثة",
    qtyOfferHintEn: "Choose one, two, or three choppers",
    qtyOffers: [
      {
        quantity: 1,
        cartQuantity: 1,
        marketPrices: { MA: 199 },
        labelAr: "قطّاعة وحدة",
        labelEn: "1 chopper",
      },
      {
        quantity: 2,
        cartQuantity: 2,
        marketPrices: { MA: 350 },
        labelAr: "جوج قطّاعات",
        labelEn: "2 choppers",
        popular: true,
      },
      {
        quantity: 3,
        cartQuantity: 3,
        marketPrices: { MA: 450 },
        labelAr: "3 قطّاعات",
        labelEn: "3 choppers",
      },
    ],
    inStock: true,
    featured: true,
    rating: 0,
    reviewCount: 0,
    hideReviews: true,
    createdAt: "2026-11-17T00:00:00.000Z",
    landing: {
      style: "pro",
      headlineAr: "تحضير أسرع… ومكونات واجدة فوق المائدة",
      headlineEn: "Faster prep. Fresh ingredients, ready to serve.",
      introAr:
        "قطّاعة كهربائية عملية لتقطيع الخضر ومكونات الطبخ بضغطة زر. خدي قطّاعة وحدة بـ199 درهم، جوج قطّاعات بـ350 درهم، أو 3 قطّاعات بـ450 درهم. الدفع عند الاستلام فالمغرب.",
      introEn:
        "A practical electric chopper for everyday vegetables and meal prep, with a transparent bowl. Get 1 chopper for 199 MAD, 2 for 350 MAD, or 3 for 450 MAD. Cash on delivery in Morocco.",
      highlights: [
        {
          icon: "zap",
          titleAr: "تحضير بضغطة زر",
          titleEn: "One-touch prep",
        },
        {
          icon: "package",
          titleAr: "اختاري العدد المناسب",
          titleEn: "Choose the quantity you need",
        },
        {
          icon: "eye",
          titleAr: "وعاء شفاف",
          titleEn: "Transparent bowl",
        },
        {
          icon: "sparkles",
          titleAr: "تنظيف أسهل",
          titleEn: "Easy-clean design",
        },
      ],
      sections: [
        {
          titleAr: "قطعي وحضري المكونات بسهولة",
          titleEn: "Prepare ingredients with ease",
          bodyAr:
            "دخلي الخضر أو المكونات من الفتحة، وضغطي على الزر باش يولي التقطيع أسرع وأسهل في تحضير الوجبات.",
          bodyEn:
            "Place ingredients into the opening and press the button for a quicker, easier meal-prep routine.",
          image: IMAGES[1],
        },
        {
          titleAr: "قطّاعة وحدة أو أكثر",
          titleEn: "One chopper or more",
          bodyAr:
            "اختاري قطّاعة وحدة بـ199 درهم، جوج قطّاعات بـ350 درهم، أو 3 قطّاعات بـ450 درهم. العدد والثمن كيبانو قبل تأكيد الطلب.",
          bodyEn:
            "Choose 1 chopper for 199 MAD, 2 choppers for 350 MAD, or 3 choppers for 450 MAD. Your quantity and total are shown before you place the order.",
          image: IMAGES[6],
        },
        {
          titleAr: "من التقطيع حتى للتقديم",
          titleEn: "From chopping to serving",
          bodyAr:
            "الوعاء الشفاف كيساعدك تراقبي المكونات، والتصميم العملي كيخليك تحضريها وتقدميها بسهولة.",
          bodyEn:
            "The transparent bowl lets you keep an eye on ingredients, while the practical design makes prep and serving simple.",
          image: IMAGES[4],
        },
        {
          titleAr: "تنظيف سهل بعد الاستعمال",
          titleEn: "Easy cleanup after use",
          bodyAr:
            "فكي الأجزاء القابلة للفك ونظفيها باستعمال الفرشاة المرفقة، باش يكون الجهاز واجد للاستعمال الموالي.",
          bodyEn:
            "Detach the removable parts and clean them with the included brush so the device is ready for next time.",
          image: IMAGES[2],
        },
      ],
      benefitsAr: [
        "3 اختيارات واضحة: 199 أو 350 أو 450 درهم",
        "اختاري قطّاعة وحدة أو جوج أو ثلاثة",
        "وعاء شفاف ومكونات قابلة للفك",
        "الدفع عند الاستلام فالمغرب",
      ],
      benefitsEn: [
        "Three clear options: 199, 350, or 450 MAD",
        "Choose one, two, or three choppers",
        "Transparent bowl and removable parts",
        "Cash on delivery in Morocco",
      ],
      faq: [
        {
          questionAr: "شنو هي اختيارات العدد المتوفرة؟",
          questionEn: "What quantity options are available?",
          answerAr:
            "كاينة قطّاعة وحدة بـ199 درهم، جوج قطّاعات بـ350 درهم، أو 3 قطّاعات بـ450 درهم.",
          answerEn:
            "Choose 1 chopper for 199 MAD, 2 choppers for 350 MAD, or 3 choppers for 450 MAD.",
        },
        {
          questionAr: "كيفاش كنأكد الطلب؟",
          questionEn: "How do I place my order?",
          answerAr:
            "اختاري العدد، عمري معلومات التوصيل، وغادي تخلصي عند الاستلام.",
          answerEn:
            "Choose the quantity, enter your delivery details, and pay when it arrives.",
        },
      ],
    },
};

const SECTION_TITLES_EN = [
  "Prepare ingredients with ease",
  "Choose the quantity you need",
  "From chopping to serving",
  "Easy cleanup after use",
];
const SECTION_TITLES_FR = [
  "Préparez vos ingrédients facilement",
  "Choisissez la quantité souhaitée",
  "De la découpe au service",
  "Un nettoyage facile après utilisation",
];
const SECTION_BODIES_EN = [
  "Place vegetables or other ingredients in the opening and press the button for a quicker meal-prep routine.",
  "Choose one, two or three choppers. The selected quantity and total are shown before you place your order.",
  "The transparent bowl lets you keep an eye on ingredients while you prepare and serve them.",
  "Remove the detachable parts and clean them with the included brush so the device is ready for next time.",
];
const SECTION_BODIES_FR = [
  "Placez les légumes ou autres ingrédients dans l'ouverture, puis appuyez sur le bouton pour préparer vos repas plus facilement.",
  "Choisissez un, deux ou trois hachoirs. La quantité et le total s'affichent avant la confirmation de la commande.",
  "Le bol transparent vous permet de surveiller les ingrédients pendant la préparation et le service.",
  "Retirez les éléments amovibles et nettoyez-les avec la brosse fournie pour préparer la prochaine utilisation.",
];

function localPrice(country: (typeof AFRICAN_MARKETS)[number], multiplier = 1) {
  const currency = currencyForCountry(country);
  const converted = 20 * DEFAULT_CURRENCY_RATES[currency] * multiplier;
  return currency === "USD" ? Math.round(converted) : retailRound(converted, currency);
}

function localizedImages(country: (typeof AFRICAN_MARKETS)[number]) {
  const lang = FRENCH_CHOPPER_MARKETS.includes(country) ? "fr" : "en";
  return [`/products/electric-vegetable-chopper-4in1-${lang}.webp`, ...IMAGES.slice(1)];
}

function productForMarket(country: (typeof AFRICAN_MARKETS)[number]): Product {
  const suffix = country.toLowerCase();
  const unitPrice = localPrice(country);
  const images = localizedImages(country);

  return {
    ...MOROCCO_CHOPPER,
    images,
    coverImage: images[0],
    id: `prod-electric-vegetable-chopper-${suffix}`,
    slug: `electric-vegetable-chopper-${suffix}`,
    categoryId: `cat-${country}`,
    availableIn: [country],
    nameFr: "Hachoir électrique 4-en-1",
    descriptionEn:
      "Chop vegetables, onions and garlic with less prep, then serve them straight from the transparent bowl. Choose one, two or three rechargeable 4-in-1 choppers.",
    descriptionFr:
      "Hachez légumes, oignons et ail plus facilement, puis servez-les directement dans le bol transparent. Choisissez un, deux ou trois hachoirs 4-en-1 rechargeables.",
    detailsEn: [
      "Quick chopping for vegetables and everyday meal prep",
      "Versatile 4-in-1 electric chopper",
      "Transparent bowl to see ingredients while preparing",
      "Rechargeable cordless design with cable included",
      "Removable parts and an included brush for easier cleaning",
    ],
    detailsFr: [
      "Découpe rapide des légumes pour la préparation des repas",
      "Hachoir électrique polyvalent 4-en-1",
      "Bol transparent pour surveiller les ingrédients",
      "Modèle sans fil rechargeable, câble inclus",
      "Éléments amovibles et brosse fournie pour faciliter le nettoyage",
    ],
    priceUSD: 20,
    marketPrices: { [country]: unitPrice },
    colors: MOROCCO_CHOPPER.colors?.map((color) => ({
      ...color,
      nameEn: color.id === "green" ? "Green" : "Blue",
      nameFr: color.id === "green" ? "Vert" : "Bleu",
    })),
    qtyOfferTitleEn: "Choose how many choppers you want",
    qtyOfferTitleFr: "Choisissez le nombre de hachoirs souhaité",
    qtyOfferHintEn: "Choose one, two or three choppers",
    qtyOfferHintFr: "Choisissez un, deux ou trois hachoirs",
    qtyOffers: [
      {
        quantity: 1,
        cartQuantity: 1,
        marketPrices: { [country]: unitPrice },
        labelAr: "قطّاعة وحدة",
        labelEn: "1 chopper",
        labelFr: "1 hachoir",
      },
      {
        quantity: 2,
        cartQuantity: 2,
        marketPrices: { [country]: localPrice(country, 350 / 199) },
        labelAr: "جوج قطّاعات",
        labelEn: "2 choppers",
        labelFr: "2 hachoirs",
        popular: true,
      },
      {
        quantity: 3,
        cartQuantity: 3,
        marketPrices: { [country]: localPrice(country, 450 / 199) },
        labelAr: "3 قطّاعات",
        labelEn: "3 choppers",
        labelFr: "3 hachoirs",
      },
    ],
    landing: MOROCCO_CHOPPER.landing
      ? {
          ...MOROCCO_CHOPPER.landing,
          headlineEn: "Faster prep. Fresh ingredients, ready to serve.",
          headlineFr: "Préparez vos ingrédients, prêts à servir.",
          introEn:
            "A practical 4-in-1 electric chopper for everyday vegetables and meal prep, with a transparent bowl and rechargeable cordless design. Choose one, two or three choppers and pay on delivery.",
          introFr:
            "Un hachoir électrique 4-en-1 pratique pour les légumes et la préparation des repas. Son bol transparent et sa conception rechargeable sans fil facilitent son utilisation. Choisissez un, deux ou trois hachoirs et payez à la livraison.",
          highlights: MOROCCO_CHOPPER.landing.highlights?.map(
            (highlight, index) => ({
              ...highlight,
              titleEn: [
                "One-touch prep",
                "Choose your quantity",
                "Transparent bowl",
                "Easy-clean design",
              ][index],
              titleFr: [
                "Préparation en un geste",
                "Choisissez la quantité",
                "Bol transparent",
                "Nettoyage facile",
              ][index],
            })
          ),
          sections: MOROCCO_CHOPPER.landing.sections.map((section, index) => ({
            ...section,
            titleEn: SECTION_TITLES_EN[index],
            titleFr: SECTION_TITLES_FR[index],
            bodyEn: SECTION_BODIES_EN[index],
            bodyFr: SECTION_BODIES_FR[index],
          })),
          benefitsEn: [
            "Versatile 4-in-1 electric chopper",
            "Choose one, two or three choppers",
            "Transparent bowl and removable parts",
            "Cash on delivery",
          ],
          benefitsFr: [
            "Hachoir électrique polyvalent 4-en-1",
            "Choisissez un, deux ou trois hachoirs",
            "Bol transparent et éléments amovibles",
            "Paiement à la livraison",
          ],
          faq: [
            {
              ...MOROCCO_CHOPPER.landing.faq[0],
              questionEn: "What quantity options are available?",
              answerEn:
                "Choose one, two or three choppers. The price for your selection is shown before you confirm the order.",
              questionFr: "Quelles quantités sont disponibles ?",
              answerFr:
                "Choisissez un, deux ou trois hachoirs. Le prix correspondant s'affiche avant la confirmation de la commande.",
            },
            {
              ...MOROCCO_CHOPPER.landing.faq[1],
              questionEn: "How do I place my order?",
              answerEn:
                "Choose the quantity, enter your delivery details and pay when your order arrives.",
              questionFr: "Comment passer commande ?",
              answerFr:
                "Choisissez la quantité, renseignez vos coordonnées de livraison et payez à la réception.",
            },
          ],
        }
      : undefined,
  };
}

export const ELECTRIC_VEGETABLE_CHOPPER_PRODUCTS: Product[] = [
  MOROCCO_CHOPPER,
  ...AFRICAN_MARKETS.map(productForMarket),
];
