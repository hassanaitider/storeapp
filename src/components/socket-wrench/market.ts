import {
  AFRICAN_STORE_MARKET_CODES,
  ENGLISH_MARKET_CODES,
  currencyForCountry,
} from "@/lib/countries";
import { DEFAULT_CURRENCY_RATES } from "@/lib/currency";
import type { CountryCode, CurrencyCode } from "@/lib/types";

/**
 * Markets for the standalone socket-wrench landing page: every African market
 * of the store, each in its own local currency, in French or English.
 *
 * Pricing: Senegal's packs are the reference (XOF). Every other XOF country
 * reuses them; other currencies are derived from the same USD value with the
 * store's default rates and rounded. The derived prices are a starting point:
 * edit PRICE_OVERRIDES to pin an exact price for a country.
 */
export type MarketKey = CountryCode;
export type Lang = "fr" | "en" | "sw";

/** Product id used only when DRY_RUN is off (must exist in the catalog). */
export const SOCKET_WRENCH_ID = "multi-function-universal-socket-wrench-tool";

export interface Pack {
  quantity: number;
  price: number;
}

export interface Img {
  src: string;
  alt: string;
  /** Intrinsic size: gives the image its natural height (w-full h-auto). */
  width?: number;
  height?: number;
}

export interface Copy {
  htmlLang: string;
  imageAlt: string;
  hook: string;
  tagline: string;
  cta: string;
  benefitsTitle: string;
  problemTitle: string;
  problemText: string;
  /** [0] full width, the rest in a 2-column grid. */
  problemImages: Img[];
  solutionTitle: string;
  solutionImage: Img;
  /** The only animated file allowed on the page. */
  demo: Img;
  demoTitle: string;
  uses: Img;
  compareTitle: string;
  compareBefore: Img & { label: string };
  compareAfter: Img & { label: string };
  benefits: { title: string; text: string }[];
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
}

export interface Market {
  key: MarketKey;
  country: CountryCode;
  currency: CurrencyCode;
  packs: Pack[];
}

const IMG = {
  problem1: { src: "/products/socket-wrench-problem-1-hd.webp", width: 800, height: 616 },
  problem2: { src: "/products/socket-wrench-problem-2-hd.webp", width: 800, height: 616 },
  problem3: { src: "/products/socket-wrench-problem-3-hd.webp", width: 800, height: 616 },
  solution1: { src: "/products/socket-wrench-solution-1-hd.webp", width: 800, height: 800 },
  solution2: { src: "/products/socket-wrench-solution-2-hd.webp", width: 800, height: 481 },
  demo: { src: "/products/socket-wrench-demo-hd.webp", width: 500, height: 650 },
  // Fixed-ratio frames (no intrinsic size needed).
  before: { src: "/products/socket-wrench-compare-before.webp" },
  after: { src: "/products/socket-wrench-compare-after.webp" },
};

const FR: Copy = {
  htmlLang: "fr",
  imageAlt: "Clé universelle multifonction pour perceuse",
  hook: "Vis rouillée ou arrondie ? Dévissez-la en quelques secondes.",
  tagline:
    "Une clé universelle pour votre perceuse. Gagnez du temps, sans effort. Paiement à la livraison.",
  cta: "Commander maintenant",
  benefitsTitle: "Pourquoi l'adopter",
  problemTitle: "Ça vous dit quelque chose ?",
  problemText: "La clé glisse, le boulon s'arrondit, et le temps file.",
  problemImages: [
    {
      ...IMG.problem1,
      alt: "Un mécanicien frustré qui peine à desserrer un boulon dans un moteur",
    },
    { ...IMG.problem2, alt: "Une clé plate qui glisse sur un boulon rouillé" },
    {
      ...IMG.problem3,
      alt: "Une pièce métallique abîmée par une clé qui a dérapé",
    },
  ],
  solutionTitle: "La solution : une clé, tous les boulons",
  solutionImage: {
    ...IMG.solution1,
    alt: "La clé universelle qui serre fermement un écrou",
  },
  demoTitle: "Voyez-la en action",
  demo: {
    ...IMG.demo,
    alt: "La clé universelle en action, vue de près",
  },
  uses: {
    ...IMG.solution2,
    alt: "La clé montée sur une perceuse et sur un cliquet, pour la voiture et le vélo",
  },
  compareTitle: "Une pièce au lieu d'une caisse à outils",
  compareBefore: {
    ...IMG.before,
    alt: "Une caisse à outils encombrée de douilles de toutes tailles",
    label: "Avant : caisse pleine",
  },
  compareAfter: {
    ...IMG.after,
    alt: "La clé universelle compacte, une seule pièce pour toutes les tailles",
    label: "Après : une seule clé",
  },
  benefits: [
    {
      title: "Vis rouillées ou abîmées",
      text: "Elle agrippe là où les autres glissent.",
    },
    { title: "Se monte sur la perceuse", text: "Dévissez sans effort." },
    {
      title: "Une clé, toutes les tailles",
      text: "Plus besoin de caisse à outils.",
    },
    { title: "Robuste et compacte", text: "Elle se range partout." },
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
};

const EN: Copy = {
  htmlLang: "en",
  imageAlt: "Multi-function universal wrench for drills",
  hook: "Rusty or rounded bolt? Loosen it in seconds.",
  tagline:
    "One universal wrench for your drill. Save time and effort. Pay on delivery.",
  cta: "Order now",
  benefitsTitle: "Why you'll love it",
  problemTitle: "Sound familiar?",
  problemText: "The wrench slips, the bolt rounds off, and time flies.",
  problemImages: [
    {
      ...IMG.problem1,
      alt: "A frustrated mechanic struggling to loosen a bolt inside an engine",
    },
    { ...IMG.problem2, alt: "A flat wrench slipping on a rusty bolt" },
    {
      ...IMG.problem3,
      alt: "A metal part damaged by a wrench that slipped",
    },
  ],
  solutionTitle: "The fix: one wrench, every bolt",
  solutionImage: {
    ...IMG.solution1,
    alt: "The universal wrench gripping a nut firmly",
  },
  demoTitle: "See it in action",
  demo: {
    ...IMG.demo,
    alt: "The universal wrench in action, close up",
  },
  uses: {
    ...IMG.solution2,
    alt: "The wrench fitted on a drill and on a ratchet, for the car and the bike",
  },
  compareTitle: "One piece instead of a toolbox",
  compareBefore: {
    ...IMG.before,
    alt: "A cluttered toolbox full of sockets of every size",
    label: "Before: a full box",
  },
  compareAfter: {
    ...IMG.after,
    alt: "The compact universal wrench, one piece for every size",
    label: "After: one wrench",
  },
  benefits: [
    { title: "Rusty or damaged bolts", text: "Grips where others slip." },
    { title: "Fits on your drill", text: "Loosen with no effort." },
    { title: "One wrench, all sizes", text: "No toolbox needed." },
    { title: "Tough and compact", text: "Stores anywhere." },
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
};

const SW: Copy = {
  htmlLang: "sw",
  imageAlt: "Spana ya kila ukubwa kwa ajili ya drili",
  hook: "Boliti yenye kutu au iliyoharibika? Ilegeze kwa sekunde chache.",
  tagline:
    "Spana moja ya kila ukubwa kwa drili yako. Okoa muda na nguvu. Lipa ukipokea.",
  cta: "Agiza sasa",
  benefitsTitle: "Kwa nini utaipenda",
  problemTitle: "Unaijua hali hii?",
  problemText: "Spana inateleza, boliti inaharibika, na muda unapotea.",
  problemImages: [
    {
      ...IMG.problem1,
      alt: "Fundi aliyekasirika akihangaika kulegeza boliti ndani ya injini",
    },
    { ...IMG.problem2, alt: "Spana ya kawaida ikiteleza kwenye boliti yenye kutu" },
    {
      ...IMG.problem3,
      alt: "Kipande cha chuma kilichoharibiwa na spana iliyoteleza",
    },
  ],
  solutionTitle: "Suluhisho: spana moja, boliti zote",
  solutionImage: {
    ...IMG.solution1,
    alt: "Spana ya kila ukubwa ikishika nati kwa nguvu",
  },
  demoTitle: "Iangalie ikifanya kazi",
  demo: {
    ...IMG.demo,
    alt: "Spana ya kila ukubwa ikifanya kazi, kwa karibu",
  },
  uses: {
    ...IMG.solution2,
    alt: "Spana ikiwa kwenye drili na kwenye ratchet, kwa gari na baiskeli",
  },
  compareTitle: "Kipande kimoja badala ya kisanduku cha zana",
  compareBefore: {
    ...IMG.before,
    alt: "Kisanduku cha zana kilichojaa soketi za kila ukubwa",
    label: "Kabla: kisanduku kizima",
  },
  compareAfter: {
    ...IMG.after,
    alt: "Spana ndogo ya kila ukubwa, kipande kimoja kwa saizi zote",
    label: "Baada: spana moja",
  },
  benefits: [
    {
      title: "Boliti zenye kutu au zilizoharibika",
      text: "Inashika pale zingine zinapoteleza.",
    },
    { title: "Inawekwa kwenye drili", text: "Legeza bila juhudi." },
    {
      title: "Spana moja, ukubwa wote",
      text: "Huhitaji kisanduku cha zana.",
    },
    { title: "Imara na ndogo", text: "Inahifadhika popote." },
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
};

const COPY: Record<Lang, Copy> = { fr: FR, en: EN, sw: SW };

export function getCopy(lang: Lang): Copy {
  return COPY[lang];
}

/* ---------------------------- Markets & prices ---------------------------- */

/** Senegal reference packs (XOF), set by the owner. */
const SN_PACKS: Pack[] = [
  { quantity: 1, price: 25999 },
  { quantity: 2, price: 46800 },
  { quantity: 3, price: 62400 },
];

/** Pin an exact price per country (local currency): { KE: [p1, p2, p3] }. */
const PRICE_OVERRIDES: Partial<Record<CountryCode, [number, number, number]>> =
  {};

function niceRound(n: number): number {
  if (n >= 100000) return Math.round(n / 1000) * 1000;
  if (n >= 10000) return Math.round(n / 500) * 500;
  if (n >= 1000) return Math.round(n / 50) * 50;
  if (n >= 100) return Math.round(n / 5) * 5;
  return Math.round(n);
}

function packsFor(country: CountryCode, currency: CurrencyCode): Pack[] {
  const pinned = PRICE_OVERRIDES[country];
  if (pinned) {
    return pinned.map((price, i) => ({ quantity: i + 1, price }));
  }
  if (currency === "XOF") return SN_PACKS;
  const usd = SN_PACKS[0].price / DEFAULT_CURRENCY_RATES.XOF;
  const unit = niceRound(usd * (DEFAULT_CURRENCY_RATES[currency] || 1));
  // Same 1 / 1.8 / 2.4 ratios as the Senegal packs.
  return [
    { quantity: 1, price: unit },
    { quantity: 2, price: niceRound(unit * 1.8) },
    { quantity: 3, price: niceRound(unit * 2.4) },
  ];
}

export const DEFAULT_MARKET: MarketKey = "SN";

export const MARKETS: Record<string, Market> = Object.fromEntries(
  AFRICAN_STORE_MARKET_CODES.map((code) => {
    const currency = currencyForCountry(code);
    return [
      code,
      { key: code, country: code, currency, packs: packsFor(code, currency) },
    ];
  }),
);

export function isSupportedCountry(code: string | undefined | null): boolean {
  return Boolean(code) && (code as string).toUpperCase() in MARKETS;
}

export function resolveMarket(code: string | undefined | null): Market {
  const c = code?.toUpperCase();
  return c && c in MARKETS ? MARKETS[c] : MARKETS[DEFAULT_MARKET];
}

/** English markets open in English, the others in French. */
export function defaultLang(country: CountryCode): Lang {
  return ENGLISH_MARKET_CODES.includes(country) ? "en" : "fr";
}

/** The shopper's chosen site language wins when we have it; otherwise the market's. */
export function pageLang(
  locale: string | undefined | null,
  country: CountryCode,
): Lang {
  return locale === "en" || locale === "fr" ? locale : defaultLang(country);
}

/** "25 999 XOF" (fr) / "25,999 XOF" (en): amount + ISO code, no decimals. */
export function formatMoney(amount: number, market: Market, lang: Lang): string {
  const n = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${n} ${market.currency}`;
}

export function packSavings(market: Market, pack: Pack): number {
  return market.packs[0].price * pack.quantity - pack.price;
}

export function priceUSD(market: Market, amount: number): number {
  const rate = DEFAULT_CURRENCY_RATES[market.currency] || 1;
  return Math.round((amount / rate) * 100) / 100;
}
