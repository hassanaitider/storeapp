import { DEFAULT_CURRENCY_RATES, retailRound } from "@/lib/currency";
import type { CountryCode, CurrencyCode } from "@/lib/types";

/**
 * Markets supported by the standalone test-organizer landing page.
 * Add a market (e.g. TZ / TZS) by adding an entry here with its own prices.
 */
export type MarketKey =
  | "SN"
  | "BF"
  | "TG"
  | "GA"
  | "BJ"
  | "CI"
  | "ML"
  | "CM"
  | "CG"
  | "GN"
  | "CD"
  | "FR"
  | "KE"
  | "TZ"
  | "KE_SW"
  | "TZ_SW";
export type PageLocale = "fr" | "en" | "sw";

export interface Pack {
  quantity: number;
  price: number;
}

export interface Copy {
  htmlLang: string;
  imageAlt: string;
  title: string;
  tagline: string;
  cta: string;
  before: string;
  after: string;
  beforeAfterLabel: string;
  demoTitle: string;
  demoAlt: string;
  features: { image: string; title: string; text: string }[];
  orderTitle: string;
  choosePack: string;
  piece: (n: number) => string;
  save: (amount: string) => string;
  name: string;
  phone: string;
  city: string;
  fillAll: string;
  badPhone: string;
  error: string;
  sending: string;
  submit: (price: string) => string;
  thanks: (name: string, pack: string, price: string) => string;
  testMode: string;
  marketLabel: string;
}

export interface Market {
  key: MarketKey;
  country: CountryCode;
  currency: CurrencyCode;
  locale: PageLocale;
  switchLabel: string;
  packs: Pack[];
  copy: Copy;
}

/** 22,000 / 39,000 / 54,000 XOF, the West-Africa price list. */
const XOF_PACK_PRICES = [22000, 39000, 54000];

/**
 * Markets with no CFA price (GNF, CDF, EUR): the XOF list converted at the
 * store's own rates and rounded like a shelf price, same rule as the product page.
 */
function convertedPacks(currency: CurrencyCode): Pack[] {
  const rate = DEFAULT_CURRENCY_RATES[currency] || 1;
  const xof = DEFAULT_CURRENCY_RATES.XOF || 1;
  return XOF_PACK_PRICES.map((xofPrice, i) => ({
    quantity: i + 1,
    price: retailRound((xofPrice / xof) * rate, currency),
  }));
}

const FR: Copy = {
  htmlLang: "fr",
  imageAlt: "Organisateur de rangement transparent et pliable",
  title: "Organisateur de rangement transparent et pliable",
  tagline: "Un espace net, une maison plus simple. Paiement à la livraison.",
  cta: "Commander maintenant",
  before: "Avant",
  after: "Après",
  beforeAfterLabel: "Avant et après",
  demoTitle: "Découvrez-le en un coup d'œil",
  demoAlt:
    "Démonstration animée de l'organisateur de rangement : avant, fonctions, pliage, empilage et résultat",
  features: [
    {
      image: "/products/storage-organizer-features-fr-optimized.webp",
      title: "Parois transparentes, tout est visible",
      text: "Les parois transparentes vous laissent voir son contenu d'un seul coup d'œil, sans rien sortir ni tout ouvrir. Spacieux et protégé de la poussière, il accueille jouets, vêtements, sacs à main, couvertures et livres, avec deux poignées pour le déplacer facilement.",
    },
    {
      image: "/products/storage-organizer-foldable-fr-optimized.webp",
      title: "Pliable, il se glisse sous le lit",
      text: "Quand vous ne l'utilisez pas, il se plie à plat et ne garde presque aucune épaisseur. Il se range ainsi très facilement sous un lit, derrière une porte ou dans un placard, sans encombrer votre chambre.",
    },
    {
      image: "/products/storage-organizer-stack-optimized.webp",
      title: "Solide, avec poignées et fermeture zippée",
      text: "La fermeture zippée garde serviettes, linge et produits de toilette bien protégés, et les deux poignées renforcées facilitent le transport. Vous le posez dans la salle de bain, le salon ou la chambre pour garder chaque pièce propre et ordonnée.",
    },
  ],
  orderTitle: "Livraison rapide · Paiement à la livraison",
  choosePack: "Choisissez votre pack",
  piece: (n) => `${n} pièce${n > 1 ? "s" : ""}`,
  save: (a) => `Économisez ${a}`,
  name: "Nom complet",
  phone: "Téléphone",
  city: "Ville",
  fillAll: "Veuillez remplir tous les champs.",
  badPhone: "Numéro de téléphone invalide.",
  error: "Une erreur est survenue. Réessayez.",
  sending: "Envoi…",
  submit: (p) => `Commander · ${p}`,
  thanks: (n, pack, p) =>
    `Merci ${n} ! Commande de ${pack} (${p}). Nous vous appellerons pour confirmer.`,
  testMode: "(Mode test : aucune commande envoyée)",
  marketLabel: "Marché de test",
};

const EN: Copy = {
  htmlLang: "en",
  imageAlt: "Clear foldable storage organizer",
  title: "Clear Foldable Storage Organizer",
  tagline:
    "See everything at a glance, keep it all together, and fold it flat when you're done. Pay on delivery.",
  cta: "Order now",
  before: "Before",
  after: "After",
  beforeAfterLabel: "Before and after",
  demoTitle: "See it in action",
  demoAlt:
    "Animated demo of the storage organizer: before, features, folding, stacking and the finished result",
  features: [
    {
      image: "/products/storage-organizer-features-optimized.webp",
      title: "Clear sides, everything visible",
      text: "The transparent sides let you see what's inside at a glance, with nothing to unpack or search through. Roomy and dustproof, it holds toys, clothes, handbags, blankets and books, with two handles to carry it easily.",
    },
    {
      image: "/products/storage-organizer-foldable-optimized.webp",
      title: "Folds flat, slides under the bed",
      text: "When you're not using it, it folds flat and keeps almost no thickness. That makes it easy to store under a bed, behind a door or in a wardrobe without cluttering your room.",
    },
    {
      image: "/products/storage-organizer-stack-optimized.webp",
      title: "Sturdy, with handles and a zip",
      text: "The zip closure keeps towels, linen and toiletries protected, and the two reinforced handles make it easy to carry. Place it in the bathroom, living room or bedroom to keep every space tidy.",
    },
  ],
  orderTitle: "Fast delivery · Pay on delivery",
  choosePack: "Choose your pack",
  piece: (n) => `${n} piece${n > 1 ? "s" : ""}`,
  save: (a) => `Save ${a}`,
  name: "Full name",
  phone: "Phone number",
  city: "Town / City",
  fillAll: "Please fill in all fields.",
  badPhone: "Invalid phone number.",
  error: "Something went wrong. Please try again.",
  sending: "Sending…",
  submit: (p) => `Order · ${p}`,
  thanks: (n, pack, p) =>
    `Thank you ${n}! Your order of ${pack} (${p}) is noted. We'll call you to confirm.`,
  testMode: "(Test mode: no order was sent)",
  marketLabel: "Test market",
};

const SW: Copy = {
  htmlLang: "sw",
  imageAlt: "Kipanga nguo kinachokunjika chenye pande wazi",
  title: "Kipanga Nguo Kinachokunjika chenye Pande Wazi",
  tagline:
    "Ona kila kitu kwa mtazamo mmoja, weka vyote pamoja, na ukunje ukimaliza. Lipa ukipokea.",
  cta: "Agiza sasa",
  before: "Kabla",
  after: "Baada",
  beforeAfterLabel: "Kabla na baada",
  demoTitle: "Ione ikifanya kazi",
  demoAlt:
    "Onyesho la kipanga nguo: kabla, sifa, kukunja, kupanga juu ya kingine na matokeo",
  features: [
    {
      image: "/products/storage-organizer-features-optimized.webp",
      title: "Pande wazi, kila kitu kinaonekana",
      text: "Pande zake wazi zinakuwezesha kuona kilichomo kwa mtazamo mmoja, bila kutoa chochote wala kutafuta. Una nafasi kubwa na unazuia vumbi, unahifadhi vinyago, nguo, mikoba, blanketi na vitabu, na una vishikio viwili vya kubebea.",
    },
    {
      image: "/products/storage-organizer-foldable-optimized.webp",
      title: "Unakunjika, unaingia chini ya kitanda",
      text: "Usipoutumia, unakunjika na kuwa bapa karibu bila unene. Hivyo ni rahisi kuuhifadhi chini ya kitanda, nyuma ya mlango au kabatini bila kujaza chumba chako.",
    },
    {
      image: "/products/storage-organizer-stack-optimized.webp",
      title: "Imara, ina vishikio na zipu",
      text: "Zipu inalinda taulo, nguo na vifaa vya usafi, na vishikio viwili vilivyoimarishwa vinarahisisha kubeba. Uweke bafuni, sebuleni au chumbani ili kila nafasi ibaki safi na nadhifu.",
    },
  ],
  orderTitle: "Uwasilishaji wa haraka · Lipa ukipokea",
  choosePack: "Chagua kifurushi chako",
  piece: (n) => (n > 1 ? `Vipande ${n}` : "Kipande 1"),
  save: (a) => `Okoa ${a}`,
  name: "Jina kamili",
  phone: "Namba ya simu",
  city: "Mji / Jiji",
  fillAll: "Tafadhali jaza sehemu zote.",
  badPhone: "Namba ya simu si sahihi.",
  error: "Hitilafu imetokea. Tafadhali jaribu tena.",
  sending: "Inatuma…",
  submit: (p) => `Agiza · ${p}`,
  thanks: (n, pack, p) =>
    `Asante ${n}! Oda yako ya ${pack} (${p}) imepokelewa. Tutakupigia kuthibitisha.`,
  testMode: "(Hali ya majaribio: hakuna oda iliyotumwa)",
  marketLabel: "Soko la majaribio",
};

/**
 * Swahili-speaking regional group. Same language for every member; the
 * country decides currency, prices and phone validation.
 */
/** Photos with French text for the French-speaking markets (others keep the original). */
export function localizedImage(src: string, locale: PageLocale): string {
  return locale === "fr"
    ? src.replace(/storage-organizer-(after|before|features|foldable|dimensions)-optimized.webp/, "storage-organizer-$1-fr-optimized.webp")
    : src;
}

export const SWAHILI_GROUP: MarketKey[] = ["KE_SW", "TZ_SW"];

export const MARKETS: Record<MarketKey, Market> = {
  SN: {
    key: "SN",
    country: "SN",
    currency: "XOF",
    locale: "fr",
    switchLabel: "Sénégal · FR",
    packs: [
      { quantity: 1, price: 22000 },
      { quantity: 2, price: 39000 },
      { quantity: 3, price: 54000 },
    ],
    copy: FR,
  },
  BF: {
    key: "BF",
    country: "BF",
    currency: "XOF",
    locale: "fr",
    switchLabel: "Burkina Faso · FR",
    packs: [
      { quantity: 1, price: 22000 },
      { quantity: 2, price: 39000 },
      { quantity: 3, price: 54000 },
    ],
    copy: FR,
  },
  TG: {
    key: "TG",
    country: "TG",
    currency: "XOF",
    locale: "fr",
    switchLabel: "Togo · FR",
    packs: [
      { quantity: 1, price: 22000 },
      { quantity: 2, price: 39000 },
      { quantity: 3, price: 54000 },
    ],
    copy: FR,
  },
  GA: {
    key: "GA",
    country: "GA",
    currency: "XAF",
    locale: "fr",
    switchLabel: "Gabon · FR",
    packs: [
      { quantity: 1, price: 22000 },
      { quantity: 2, price: 39000 },
      { quantity: 3, price: 54000 },
    ],
    copy: FR,
  },
  BJ: {
    key: "BJ",
    country: "BJ",
    currency: "XOF",
    locale: "fr",
    switchLabel: "Bénin · FR",
    packs: [
      { quantity: 1, price: 22000 },
      { quantity: 2, price: 39000 },
      { quantity: 3, price: 54000 },
    ],
    copy: FR,
  },
  CI: {
    key: "CI",
    country: "CI",
    currency: "XOF",
    locale: "fr",
    switchLabel: "Côte d'Ivoire · FR",
    packs: [
      { quantity: 1, price: 22000 },
      { quantity: 2, price: 39000 },
      { quantity: 3, price: 54000 },
    ],
    copy: FR,
  },
  ML: {
    key: "ML",
    country: "ML",
    currency: "XOF",
    locale: "fr",
    switchLabel: "Mali · FR",
    packs: [
      { quantity: 1, price: 22000 },
      { quantity: 2, price: 39000 },
      { quantity: 3, price: 54000 },
    ],
    copy: FR,
  },
  CM: {
    key: "CM",
    country: "CM",
    currency: "XAF",
    locale: "fr",
    switchLabel: "Cameroun · FR",
    packs: [
      { quantity: 1, price: 22000 },
      { quantity: 2, price: 39000 },
      { quantity: 3, price: 54000 },
    ],
    copy: FR,
  },
  CG: {
    key: "CG",
    country: "CG",
    currency: "XAF",
    locale: "fr",
    switchLabel: "Congo · FR",
    packs: [
      { quantity: 1, price: 22000 },
      { quantity: 2, price: 39000 },
      { quantity: 3, price: 54000 },
    ],
    copy: FR,
  },
  GN: {
    key: "GN",
    country: "GN",
    currency: "GNF",
    locale: "fr",
    switchLabel: "Guinée · FR",
    packs: convertedPacks("GNF"),
    copy: FR,
  },
  CD: {
    key: "CD",
    country: "CD",
    currency: "CDF",
    locale: "fr",
    switchLabel: "RD Congo · FR",
    packs: convertedPacks("CDF"),
    copy: FR,
  },
  FR: {
    key: "FR",
    country: "FR",
    currency: "EUR",
    locale: "fr",
    switchLabel: "France · FR",
    packs: convertedPacks("EUR"),
    copy: FR,
  },
  KE: {
    key: "KE",
    country: "KE",
    currency: "KES",
    locale: "en",
    switchLabel: "Kenya · EN",
    packs: [
      { quantity: 1, price: 2900 },
      { quantity: 2, price: 5200 },
      { quantity: 3, price: 7200 },
    ],
    copy: EN,
  },
  TZ: {
    key: "TZ",
    country: "TZ",
    currency: "TZS",
    locale: "en",
    switchLabel: "Tanzania · EN",
    packs: [
      { quantity: 1, price: 82500 },
      { quantity: 2, price: 148500 },
      { quantity: 3, price: 198000 },
    ],
    copy: EN,
  },
  KE_SW: {
    key: "KE_SW",
    country: "KE",
    currency: "KES",
    locale: "sw",
    switchLabel: "Kenya · SW",
    packs: [
      { quantity: 1, price: 2900 },
      { quantity: 2, price: 5200 },
      { quantity: 3, price: 7200 },
    ],
    copy: SW,
  },
  TZ_SW: {
    key: "TZ_SW",
    country: "TZ",
    currency: "TZS",
    locale: "sw",
    switchLabel: "Tanzania · SW",
    packs: [
      { quantity: 1, price: 82500 },
      { quantity: 2, price: 148500 },
      { quantity: 3, price: 198000 },
    ],
    copy: SW,
  },
};

/** Market for a shopper's country: only exact country keys (KE, TZ, SN...). */
export function marketForCountry(
  country: string | undefined | null
): Market | undefined {
  const k = country?.toUpperCase();
  return k && k in MARKETS ? MARKETS[k as MarketKey] : undefined;
}

export const DEFAULT_MARKET: MarketKey = "SN";

export function resolveMarket(value: string | string[] | undefined): Market {
  // Accepts "KE", "ke-sw", "TZ_SW", ...
  const v = (Array.isArray(value) ? value[0] : value)
    ?.toUpperCase()
    .replace("-", "_");
  return v && v in MARKETS ? MARKETS[v as MarketKey] : MARKETS[DEFAULT_MARKET];
}

/** "22 000 XOF" (fr) / "2,900 KES" (en): amount + ISO code, no decimals. */
export function formatMoney(amount: number, market: Market): string {
  const n = new Intl.NumberFormat(market.locale === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: market.currency === "EUR" ? 2 : 0,
  }).format(amount); // sw uses the same grouping as en
  return `${n} ${market.currency}`;
}

export function packSavings(market: Market, pack: Pack): number {
  return market.packs[0].price * pack.quantity - pack.price;
}

export function priceUSD(market: Market, amount: number): number {
  const rate = DEFAULT_CURRENCY_RATES[market.currency] || 1;
  return Math.round((amount / rate) * 100) / 100;
}
