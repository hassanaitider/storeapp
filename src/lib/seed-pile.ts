import { currencyForCountry } from "./countries";
import { DEFAULT_CURRENCY_RATES } from "./currency";
import type { CountryCode, Product, ProductQtyOffer } from "./types";

/**
 * Rechargeable Type-C batteries (D size). One plain product per market.
 * price = local price of ONE pack; the 2 / 3 pack offers are -10% / -20%.
 * No reviews (none are real yet), 7-day guarantee. Copy mirrors ghani.shop.
 */
export const PILE_ID = "prod-pile-rechargeable";

const DATA = {
  "nameEn": "Rechargeable batteries, Type-C 1.5V, 12000mWh (D size)",
  "nameFr": "Piles rechargeables Type-C 1,5V, 12000mWh (format D)",
  "descEn": "D size 1.5V lithium rechargeable batteries with a built-in Type-C port. Recharge from any USB port, no charger dock needed. Pay on delivery.",
  "descFr": "Piles rechargeables format D, 1,5V, lithium, avec port Type-C intégré. Rechargez-les sur n’importe quel port USB, sans chargeur encombrant. Paiement à la livraison.",
  "sections": [
    {
      "image": "/products/pile-rechargeable/charge-live.webp",
      "titleEn": "Charge it directly with a Type-C cable",
      "titleFr": "Rechargez-la directement avec un câble Type-C",
      "bodyEn": "Plug the cable straight into the battery: the green light shows it is charging. No separate charger dock needed. A full charge takes about 4 hours.",
      "bodyFr": "Branchez le câble directement sur la pile : le voyant vert indique que la charge est en cours. Aucun chargeur encombrant. Une charge complète prend environ 4 heures.",
      "titleSw": "Ichaji moja kwa moja kwa kebo ya Type-C",
      "bodySw": "Chomeka kebo moja kwa moja kwenye betri: taa ya kijani inaonyesha kwamba inachaji. Huhitaji kituo cha kuchaji. Chaji kamili huchukua takriban saa 4."
    },
    {
      "image": "/products/pile-rechargeable/chauffe-eau.webp",
      "titleEn": "Fits the devices that take D batteries",
      "titleFr": "Pour les appareils qui utilisent des piles D",
      "bodyEn": "Replace the disposable D batteries in your water heater, torches, radios and more. Same 1.5V as standard D batteries, so they go exactly where the old ones went.",
      "bodyFr": "Remplacez les piles D jetables de votre chauffe-eau, lampes, radios et autres appareils. Même tension 1,5V que les piles D classiques : elles se placent exactement au même endroit.",
      "titleSw": "Zinafaa vifaa vinavyotumia betri za D",
      "bodySw": "Badilisha betri za D za kutupa kwenye hita ya maji, tochi, redio na vifaa vingine. Zina volti 1.5V kama betri za kawaida za D, kwa hiyo zinaingia mahali pale pale."
    },
    {
      "image": "/products/pile-rechargeable/fini-les-jetables.webp",
      "titleEn": "Stop buying disposable batteries",
      "titleFr": "Fini les piles jetables à racheter",
      "bodyEn": "Instead of throwing batteries away and buying new ones again and again, recharge these over USB. Rated by the manufacturer for up to 1,200 recharges.",
      "bodyFr": "Au lieu de jeter vos piles et d’en racheter sans cesse, rechargez celles-ci en USB. Jusqu’à 1 200 recharges annoncées par le fabricant.",
      "titleSw": "Acha kununua betri za kutupa",
      "bodySw": "Badala ya kutupa betri na kununua nyingine tena na tena, zichaji kwa USB. Mtengenezaji anasema zinaweza kuchajiwa hadi mara 1,200."
    },
    {
      "image": "/products/pile-rechargeable/usbc.webp",
      "titleEn": "Charge from a laptop, a phone charger or a power bank",
      "titleFr": "Rechargez sur un ordinateur, un chargeur de téléphone ou une batterie externe",
      "bodyEn": "Any USB port will do. One cable, nothing else to buy.",
      "bodyFr": "N’importe quel port USB convient. Un seul câble, rien d’autre à acheter.",
      "titleSw": "Chaji kwenye kompyuta, chaja ya simu au power bank",
      "bodySw": "Mlango wowote wa USB unatosha. Kebo moja, huhitaji kununua kitu kingine."
    },
    {
      "image": "/products/pile-rechargeable/cable.webp",
      "titleEn": "Built-in Type-C port",
      "titleFr": "Port Type-C intégré",
      "bodyEn": "The charging port is on the battery itself, with a green indicator light, so you can see at a glance when it is charging.",
      "bodyFr": "Le port de charge est directement sur la pile, avec un voyant vert : vous voyez en un coup d’œil que la charge est en cours.",
      "titleSw": "Mlango wa Type-C ndani ya betri",
      "bodySw": "Mlango wa kuchaji uko kwenye betri yenyewe, pamoja na taa ya kijani, kwa hiyo unaona mara moja kwamba inachaji."
    },
    {
      "image": "/products/pile-rechargeable/pack.webp",
      "titleEn": "What is in the box",
      "titleFr": "Ce que contient le pack",
      "bodyEn": "A pack of 2 rechargeable batteries and a Type-C charging cable, ready to use. Pay on delivery.",
      "bodyFr": "Un lot de 2 piles rechargeables et un câble de charge Type-C, prêts à l’emploi. Paiement à la livraison.",
      "titleSw": "Kilichomo kwenye kifurushi",
      "bodySw": "Kifurushi cha betri 2 zinazochajiwa na kebo ya kuchaji ya Type-C, tayari kutumika. Lipa ukipokea."
    }
  ],
  "specEn": [
    "Type: D size (R20) lithium rechargeable battery",
    "Voltage: 1.5V constant output",
    "Capacity: 12000mWh (8000 mAh)",
    "Charging: built-in Type-C port, about 4 hours for a full charge",
    "Lifespan: up to 1,200 recharges (manufacturer figure)",
    "Holds its charge for 5 to 6 months when not in use",
    "In the pack: 2 batteries and a Type-C cable"
  ],
  "specFr": [
    "Type : pile rechargeable lithium format D (R20)",
    "Tension : 1,5V constante",
    "Capacité : 12000mWh (8000 mAh)",
    "Recharge : port Type-C intégré, environ 4 heures pour une charge complète",
    "Durée de vie : jusqu’à 1 200 recharges (donnée du fabricant)",
    "Garde sa charge pendant 5 à 6 mois quand on ne s’en sert pas",
    "Dans le lot : 2 piles et un câble Type-C"
  ],
  "faq": [
    {
      "qEn": "How does cash on delivery work?",
      "qFr": "Comment fonctionne le paiement à la livraison ?",
      "aEn": "You order without paying. Our team calls to confirm, then you pay the courier in cash when your parcel arrives.",
      "aFr": "Vous commandez sans payer. Notre équipe vous appelle pour confirmer, puis vous réglez en espèces au livreur à la réception de votre colis."
    },
    {
      "qEn": "How long does delivery take?",
      "qFr": "Quels sont les délais de livraison ?",
      "aEn": "Usually 2 to 5 business days depending on your city and country. We confirm the exact time on the call.",
      "aFr": "En général 2 à 5 jours ouvrés selon votre ville et votre pays. Nous vous confirmons le délai précis lors de l’appel."
    },
    {
      "qEn": "Which devices can I use them in?",
      "qFr": "Dans quels appareils puis-je les utiliser ?",
      "aEn": "In any device that takes D size (R20) 1.5V batteries, such as gas water heaters, torches and radios. Check that your device uses size D before ordering.",
      "aFr": "Dans tout appareil qui utilise des piles de format D (R20) 1,5V : chauffe-eau à gaz, lampes, radios, etc. Vérifiez que votre appareil utilise bien le format D avant de commander."
    },
    {
      "qEn": "How do I charge them?",
      "qFr": "Comment les recharger ?",
      "aEn": "Plug the Type-C cable into the battery and into any USB port, phone charger or power bank. A full charge takes about 4 hours.",
      "aFr": "Branchez le câble Type-C sur la pile et sur n’importe quel port USB, chargeur de téléphone ou batterie externe. Une charge complète prend environ 4 heures."
    },
    {
      "qEn": "How long do they hold their charge?",
      "qFr": "Combien de temps gardent-elles leur charge ?",
      "aEn": "When not in use, the batteries keep their charge for 5 to 6 months.",
      "aFr": "Quand elles ne sont pas utilisées, les piles gardent leur charge pendant 5 à 6 mois."
    },
    {
      "qEn": "Is there a guarantee?",
      "qFr": "Y a-t-il une garantie ?",
      "aEn": "Yes, a 7-day guarantee. If your batteries are defective or do not work, tell us within 7 days of receiving them and we will replace them.",
      "aFr": "Oui, une garantie de 7 jours. Si vos piles sont défectueuses ou ne fonctionnent pas, signalez-le dans les 7 jours suivant la réception et nous les remplaçons."
    },
    {
      "qEn": "Is shipping free?",
      "qFr": "La livraison est-elle offerte ?",
      "aEn": "Yes, delivery is free on every order.",
      "aFr": "Oui, la livraison est offerte sur toutes les commandes."
    }
  ],
  "markets": {
    "CI": {
      "price": 26000,
      "step": 100
    },
    "SN": {
      "price": 26000,
      "step": 100
    },
    "ML": {
      "price": 26000,
      "step": 100
    },
    "BF": {
      "price": 26000,
      "step": 100
    },
    "CM": {
      "price": 26000,
      "step": 100
    },
    "GA": {
      "price": 26000,
      "step": 100
    },
    "CG": {
      "price": 26000,
      "step": 100
    },
    "GQ": {
      "price": 26000,
      "step": 100
    },
    "TD": {
      "price": 26000,
      "step": 100
    },
    "CF": {
      "price": 26000,
      "step": 100
    },
    "CD": {
      "price": 84000,
      "step": 100
    },
    "GN": {
      "price": 420000,
      "step": 1000
    },
    "TZ": {
      "price": 99999,
      "step": 1
    },
    "KE": {
      "price": 4700,
      "step": 10
    },
    "ZM": {
      "price": 849,
      "step": 1
    },
    "ZA": {
      "price": 699,
      "step": 1
    },
    "UG": {
      "price": 159000,
      "step": 100
    },
    "GH": {
      "price": 525,
      "step": 1
    },
    "ZW": {
      "price": 35,
      "step": 1
    },
    "SS": {
      "price": 214000,
      "step": 100
    }
  },
  "labels": {
    "en": [
      "1 pack (2 batteries)",
      "2 packs (4 batteries)",
      "3 packs (6 batteries)"
    ],
    "fr": [
      "1 lot (2 piles)",
      "2 lots (4 piles)",
      "3 lots (6 piles)"
    ]
  }
} as const;

const CFA = 26000;
const MARKETS: Partial<Record<CountryCode, { price: number; step: number }>> = {
  CI: { price: CFA, step: 100 }, SN: { price: CFA, step: 100 }, ML: { price: CFA, step: 100 },
  BF: { price: CFA, step: 100 }, CM: { price: CFA, step: 100 }, GA: { price: CFA, step: 100 },
  CG: { price: CFA, step: 100 }, TG: { price: CFA, step: 100 }, BJ: { price: CFA, step: 100 },
  CD: { price: 84000, step: 100 }, GN: { price: 420000, step: 1000 },
  TZ: { price: 99999, step: 1 }, KE: { price: 4700, step: 10 }, ZM: { price: 849, step: 1 },
  ZA: { price: 699, step: 1 }, UG: { price: 159000, step: 100 }, GH: { price: 525, step: 1 },
  ZW: { price: 35, step: 1 }, SS: { price: 214000, step: 100 },
};

export const PILE_COUNTRIES = Object.keys(MARKETS) as CountryCode[];

function productFor(code: CountryCode): Product {
  const m = MARKETS[code]!;
  // DR Congo is priced in USD in this store: convert the CDF price.
  const cdUsd = code === "CD" && currencyForCountry("CD") === "USD";
  const unit = cdUsd ? Math.round(m.price / DEFAULT_CURRENCY_RATES.CDF) : m.price;
  const step = cdUsd ? 1 : m.step;
  const total = (qty: number, off: number) =>
    Math.round((unit * qty * (1 - off)) / step) * step;
  const tiers = [
    { quantity: 1, off: 0, popular: false },
    { quantity: 2, off: 0.1, popular: true },
    { quantity: 3, off: 0.2, popular: false },
  ];
  const qtyOffers: ProductQtyOffer[] = tiers.map((t, i) => ({
    quantity: t.quantity,
    marketPrices: { [code]: i === 0 ? unit : total(t.quantity, t.off) },
    discountPercent: t.off ? t.off * 100 : undefined,
    labelAr: DATA.labels.en[i],
    labelEn: DATA.labels.en[i],
    labelFr: DATA.labels.fr[i],
    popular: t.popular,
  }));
  const suffix = code.toLowerCase();
  const usdRate = (DEFAULT_CURRENCY_RATES as Record<string, number>)[currencyForCountry(code)] || 1;
  return {
    id: `${PILE_ID}-${suffix}`,
    slug: `pile-rechargeable-${suffix}`,
    categoryId: `cat-${code}`,
    nameAr: DATA.nameEn,
    nameEn: DATA.nameEn,
    nameFr: DATA.nameFr,
    descriptionAr: `<p>${DATA.descEn}</p>`,
    descriptionEn: `<p>${DATA.descEn}</p>`,
    descriptionFr: `<p>${DATA.descFr}</p>`,
    detailsAr: [...DATA.specEn],
    detailsEn: [...DATA.specEn],
    detailsFr: [...DATA.specFr],
    landing: {
      headlineAr: DATA.nameEn,
      headlineEn: DATA.nameEn,
      headlineFr: DATA.nameFr,
      introAr: DATA.descEn,
      introEn: DATA.descEn,
      introFr: DATA.descFr,
      sections: DATA.sections.map((s) => ({
        image: s.image,
        titleAr: s.titleEn, titleEn: s.titleEn, titleFr: s.titleFr, titleSw: s.titleSw,
        bodyAr: s.bodyEn, bodyEn: s.bodyEn, bodyFr: s.bodyFr, bodySw: s.bodySw,
      })),
      benefitsAr: [...DATA.specEn],
      benefitsEn: [...DATA.specEn],
      benefitsFr: [...DATA.specFr],
      faq: DATA.faq.map((f) => ({
        questionAr: f.qEn, questionEn: f.qEn, questionFr: f.qFr,
        answerAr: f.aEn, answerEn: f.aEn, answerFr: f.aFr,
      })),
      reviews: [],
    },
    priceUSD: Math.round((unit / usdRate) * 100) / 100,
    marketPrices: { [code]: unit },
    qtyOffers,
    availableIn: [code],
    images: [
      "/products/pile-rechargeable/cover.webp",
      "/products/pile-rechargeable/pack.webp",
      "/products/pile-rechargeable/usbc.webp",
      "/products/pile-rechargeable/chauffe-eau.webp",
    ],
    coverImage: "/products/pile-rechargeable/cover.webp",
    colors: [],
    customColorEnabled: false,
    hideReviews: true,
    inStock: true,
    featured: false,
    rating: 0,
    reviewCount: 0,
    createdAt: "2027-01-01T00:00:00.000Z",
  };
}

export const PILE_PRODUCTS: Product[] = PILE_COUNTRIES.map(productFor);
