import { DEFAULT_CURRENCY_RATES } from "@/lib/currency";
import type { CountryCode, CurrencyCode } from "@/lib/types";

/**
 * Markets supported by the standalone test-organizer landing page.
 * Add a market (e.g. TZ / TZS) by adding an entry here with its own prices.
 */
export type MarketKey = "SN" | "KE" | "TZ";
export type PageLocale = "fr" | "en";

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

const FR: Copy = {
  htmlLang: "fr",
  imageAlt: "Organisateur de rangement",
  title: "Organisateur de rangement",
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
      image: "/products/storage-organizer-features-optimized.webp",
      title: "Tout à portée de main",
      text: "Des compartiments pensés pour ranger et retrouver vos affaires en un clin d'œil.",
    },
    {
      image: "/products/storage-organizer-foldable-optimized.webp",
      title: "Pliable et compact",
      text: "Il se plie quand vous n'en avez pas besoin et ne prend presque aucune place.",
    },
    {
      image: "/products/storage-organizer-stack-optimized.webp",
      title: "Empilable",
      text: "Superposez plusieurs unités pour gagner de la place sans perdre en accessibilité.",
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
      title: "Everything within reach",
      text: "Clear sides and roomy compartments help you find what you need in seconds.",
    },
    {
      image: "/products/storage-organizer-foldable-optimized.webp",
      title: "Folds flat when you're done",
      text: "No use for it today? Fold it flat and slide it away, it barely takes up any room.",
    },
    {
      image: "/products/storage-organizer-stack-optimized.webp",
      title: "Stack it, save space",
      text: "Pile several units up to free your floor and still reach every item easily.",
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
};

export const DEFAULT_MARKET: MarketKey = "SN";

export function resolveMarket(value: string | string[] | undefined): Market {
  const v = (Array.isArray(value) ? value[0] : value)?.toUpperCase();
  return v === "KE" || v === "SN" || v === "TZ"
    ? MARKETS[v]
    : MARKETS[DEFAULT_MARKET];
}

/** "22 000 XOF" (fr) / "2,900 KES" (en): amount + ISO code, no decimals. */
export function formatMoney(amount: number, market: Market): string {
  const n = new Intl.NumberFormat(market.locale === "fr" ? "fr-FR" : "en-US", {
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
