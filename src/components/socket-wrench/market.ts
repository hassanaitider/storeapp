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
export type Lang = "fr" | "en";

/** Product id used only when DRY_RUN is off (must exist in the catalog). */
export const SOCKET_WRENCH_ID = "multi-function-universal-socket-wrench-tool";

export interface Pack {
  quantity: number;
  price: number;
}

export interface Img {
  src: string;
  alt: string;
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
  problem1: "/products/socket-wrench-problem-1.webp",
  problem2: "/products/socket-wrench-problem-2.webp",
  problem3: "/products/socket-wrench-problem-3.webp",
  solution1: "/products/socket-wrench-solution-1.webp",
  solution2: "/products/socket-wrench-solution-2.webp",
  demo: "/products/socket-wrench-demo.webp",
  before: "/products/socket-wrench-compare-before.webp",
  after: "/products/socket-wrench-compare-after.webp",
};

const FR: Copy = {
  htmlLang: "fr",
  imageAlt: "Clé à douille universelle multifonction pour perceuse",
  hook: "Vis rouillée ? Écrou arrondi ? Débloquez-les en quelques secondes.",
  tagline:
    "La clé universelle qui se monte sur votre perceuse. Plus besoin de toute une caisse à outils. Paiement à la livraison.",
  cta: "Commander maintenant",
  benefitsTitle: "Pourquoi vous allez l'adopter",
  problemTitle: "Vous connaissez ça ?",
  problemText:
    "La clé classique glisse, la tête du boulon s'arrondit, et vous perdez des heures pour une simple vis.",
  problemImages: [
    {
      src: IMG.problem1,
      alt: "Un mécanicien frustré qui peine à desserrer un boulon dans un moteur",
    },
    { src: IMG.problem2, alt: "Une clé plate qui glisse sur un boulon rouillé" },
    {
      src: IMG.problem3,
      alt: "Une pièce métallique abîmée par une clé qui a dérapé",
    },
  ],
  solutionTitle: "La solution : une seule clé, qui agrippe tout",
  solutionImage: {
    src: IMG.solution1,
    alt: "La clé universelle qui serre fermement un écrou",
  },
  demoTitle: "Voyez-la à l'œuvre",
  demo: {
    src: IMG.demo,
    alt: "La clé à douille universelle en action, vue de près",
  },
  uses: {
    src: IMG.solution2,
    alt: "La clé montée sur une perceuse et sur un cliquet, pour la voiture et le vélo",
  },
  compareTitle: "Une caisse à outils entière… ou une seule pièce",
  compareBefore: {
    src: IMG.before,
    alt: "Une caisse à outils encombrée de douilles de toutes tailles",
    label: "Avant : une caisse pleine de douilles",
  },
  compareAfter: {
    src: IMG.after,
    alt: "La clé universelle compacte, une seule pièce pour toutes les tailles",
    label: "Après : une seule clé compacte",
  },
  benefits: [
    {
      title: "Vis et écrous abîmés ? Ça passe.",
      text: "Elle agrippe les boulons rouillés, usés ou arrondis là où une clé classique glisse.",
    },
    {
      title: "Se monte sur votre perceuse",
      text: "Vissez et dévissez en un instant, sans forcer et sans vous abîmer les mains.",
    },
    {
      title: "Une seule clé, plusieurs tailles",
      text: "Fini la caisse à outils complète : un seul outil compact pour de nombreux travaux.",
    },
    {
      title: "Robuste et compacte",
      text: "Pensée pour la maison, l'atelier et la voiture. Elle se range n'importe où.",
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
};

const EN: Copy = {
  htmlLang: "en",
  imageAlt: "Multi-function universal socket wrench for drills",
  hook: "Rusty screw? Rounded-off nut? Loosen them in seconds.",
  tagline:
    "The universal wrench that fits on your drill. No more carrying a whole toolbox. Pay on delivery.",
  cta: "Order now",
  benefitsTitle: "Why you'll love it",
  problemTitle: "Sound familiar?",
  problemText:
    "The wrench slips, the bolt head rounds off, and one simple screw eats up hours of your day.",
  problemImages: [
    {
      src: IMG.problem1,
      alt: "A frustrated mechanic struggling to loosen a bolt inside an engine",
    },
    { src: IMG.problem2, alt: "A flat wrench slipping on a rusty bolt" },
    {
      src: IMG.problem3,
      alt: "A metal part damaged by a wrench that slipped",
    },
  ],
  solutionTitle: "The fix: one wrench that grips anything",
  solutionImage: {
    src: IMG.solution1,
    alt: "The universal wrench gripping a nut firmly",
  },
  demoTitle: "See it in action",
  demo: {
    src: IMG.demo,
    alt: "The universal socket wrench in action, close up",
  },
  uses: {
    src: IMG.solution2,
    alt: "The wrench fitted on a drill and on a ratchet, for the car and the bike",
  },
  compareTitle: "A whole toolbox… or one single piece",
  compareBefore: {
    src: IMG.before,
    alt: "A cluttered toolbox full of sockets of every size",
    label: "Before: a box full of sockets",
  },
  compareAfter: {
    src: IMG.after,
    alt: "The compact universal wrench, one piece for every size",
    label: "After: one compact wrench",
  },
  benefits: [
    {
      title: "Damaged screws and nuts? No problem.",
      text: "It grips rusty, worn or rounded-off bolts where a regular wrench just slips.",
    },
    {
      title: "Fits on your drill",
      text: "Tighten and loosen in an instant, with no strain and no scraped knuckles.",
    },
    {
      title: "One wrench, many sizes",
      text: "No more full toolbox: a single compact tool for a wide range of jobs.",
    },
    {
      title: "Tough and compact",
      text: "Built for the home, the workshop and the car. It stores anywhere.",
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
};

const COPY: Record<Lang, Copy> = { fr: FR, en: EN };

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
