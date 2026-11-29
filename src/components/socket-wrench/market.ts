import { DEFAULT_CURRENCY_RATES } from "@/lib/currency";
import type { CountryCode, CurrencyCode } from "@/lib/types";

/**
 * Markets for the standalone socket-wrench landing page.
 * To add Kenya (KES) / Tanzania (TZS): extend MarketKey, add an entry to
 * MARKETS with its own prices, and give it an English `copy` block.
 */
export type MarketKey = "SN";
export type PageLocale = "fr";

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
      src: "/products/socket-wrench-problem-1.webp",
      alt: "Un mécanicien frustré qui peine à desserrer un boulon dans un moteur",
    },
    {
      src: "/products/socket-wrench-problem-2.webp",
      alt: "Une clé plate qui glisse sur un boulon rouillé",
    },
    {
      src: "/products/socket-wrench-problem-3.webp",
      alt: "Une pièce métallique abîmée par une clé qui a dérapé",
    },
  ],
  solutionTitle: "La solution : une seule clé, qui agrippe tout",
  solutionImage: {
    src: "/products/socket-wrench-solution-1.webp",
    alt: "La clé universelle qui serre fermement un écrou",
  },
  demoTitle: "Voyez-la à l'œuvre",
  demo: {
    src: "/products/socket-wrench-demo.webp",
    alt: "La clé à douille universelle en action, vue de près",
  },
  uses: {
    src: "/products/socket-wrench-solution-2.webp",
    alt: "La clé montée sur une perceuse et sur un cliquet, pour la voiture et le vélo",
  },
  compareTitle: "Une caisse à outils entière… ou une seule pièce",
  compareBefore: {
    src: "/products/socket-wrench-compare-before.webp",
    alt: "Une caisse à outils encombrée de douilles de toutes tailles",
    label: "Avant : une caisse pleine de douilles",
  },
  compareAfter: {
    src: "/products/socket-wrench-compare-after.webp",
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
  marketLabel: "Marché de test",
};

export const MARKETS: Record<MarketKey, Market> = {
  SN: {
    key: "SN",
    country: "SN",
    currency: "XOF",
    locale: "fr",
    switchLabel: "Sénégal · FR",
    packs: [
      { quantity: 1, price: 25999 },
      { quantity: 2, price: 46800 },
      { quantity: 3, price: 62400 },
    ],
    copy: FR,
  },
};

export const DEFAULT_MARKET: MarketKey = "SN";

export function resolveMarket(value: string | string[] | undefined): Market {
  const v = (Array.isArray(value) ? value[0] : value)?.toUpperCase();
  return v && v in MARKETS ? MARKETS[v as MarketKey] : MARKETS[DEFAULT_MARKET];
}

/** "9 900 XOF": amount + ISO code, no decimals. */
export function formatMoney(amount: number, market: Market): string {
  const n = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(
    amount,
  );
  return `${n} ${market.currency}`;
}

export function packSavings(market: Market, pack: Pack): number {
  return market.packs[0].price * pack.quantity - pack.price;
}

export function priceUSD(market: Market, amount: number): number {
  const rate = DEFAULT_CURRENCY_RATES[market.currency] || 1;
  return Math.round((amount / rate) * 100) / 100;
}
