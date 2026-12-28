import { currencyForCountry, isFrenchMarket, isStoreMarket } from "@/lib/countries";
import { DEFAULT_CURRENCY_RATES } from "@/lib/currency";
import type { CountryCode } from "@/lib/types";
import { en, type Dict } from "./copy-en";
import { fr } from "./copy-fr";

/** Product id sent with every order; routes the order to the product's own Google Sheet. */
export const INSPECT_PEN_ID = "inspectpro-led-inspection-pen";

export type Lang = "fr" | "en";

/** Local price of ONE piece, rounded to `step`. Edit only here to change prices. */
const PRICES: Partial<Record<CountryCode, { price: number; step: number }>> = {
  CI: { price: 22000, step: 100 },
  SN: { price: 22000, step: 100 },
  ML: { price: 22000, step: 100 },
  BF: { price: 22000, step: 100 },
  CM: { price: 22000, step: 100 },
  GA: { price: 22000, step: 100 },
  TG: { price: 22000, step: 100 },
  BJ: { price: 22000, step: 100 },
  CG: { price: 22000, step: 100 },
  CD: { price: 87000, step: 100 },
  GN: { price: 329000, step: 100 },
  ZM: { price: 750, step: 5 },
  TZ: { price: 87000, step: 100 },
  KE: { price: 4200, step: 10 },
  UG: { price: 135000, step: 100 },
  GH: { price: 399, step: 1 },
  SS: { price: 45000, step: 100 },
  ZA: { price: 599, step: 1 }, // ZAR
  ZW: { price: 32, step: 1 }, // USD (599 ZAR at 18.5)
};

/** Store markets this page sells in. */
export const INSPECT_PEN_COUNTRIES = (Object.keys(PRICES) as CountryCode[]).filter((c) => isStoreMarket(c));

export const DEFAULT_COUNTRY: CountryCode = "CI";
const COMPARE_RATIO = 1.5;

export const OFFERS = [
  { qty: 1, discountPct: 0, badge: null },
  { qty: 2, discountPct: 10, badge: "popular" },
  { qty: 3, discountPct: 20, badge: "best" },
] as const;

export interface Market {
  country: CountryCode;
  currency: string; // ISO code used for the order and the rate
  label: string; // shown next to amounts (FCFA for XOF/XAF)
  price: number;
  step: number;
  lang: Lang;
}

export function isSupportedCountry(code: string | undefined | null): code is CountryCode {
  const c = code?.toUpperCase() as CountryCode | undefined;
  return Boolean(c && PRICES[c] && isStoreMarket(c));
}

export function resolveMarket(code: string | undefined | null): Market {
  const c = (isSupportedCountry(code) ? code!.toUpperCase() : DEFAULT_COUNTRY) as CountryCode;
  const { price, step } = PRICES[c]!;
  const currency = currencyForCountry(c);
  return {
    country: c,
    currency,
    label: currency === "XOF" || currency === "XAF" ? "FCFA" : currency,
    price,
    step,
    // French-speaking markets are always French; nothing else switches them.
    lang: isFrenchMarket(c) ? "fr" : "en",
  };
}

export interface Quote {
  qty: number;
  subtotal: number;
  discount: number;
  discountPct: number;
  total: number;
}

export function quote(qty: number, m: Market): Quote {
  const offer = OFFERS.find((o) => o.qty === qty) ?? OFFERS[0];
  const subtotal = m.price * offer.qty;
  const total = Math.round((subtotal * (1 - offer.discountPct / 100)) / m.step) * m.step;
  return { qty: offer.qty, subtotal, discount: subtotal - total, discountPct: offer.discountPct, total };
}

export function comparePrice(m: Market): number {
  return Math.round((m.price * COMPARE_RATIO) / m.step) * m.step;
}

export function savePct(m: Market): number {
  return Math.round((1 - m.price / comparePrice(m)) * 100);
}

export function money(amount: number, m: Market): string {
  const n = new Intl.NumberFormat(m.lang === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${n}\u00A0${m.label}`;
}

export function toUSD(amount: number, m: Market): number {
  const rate = (DEFAULT_CURRENCY_RATES as Record<string, number>)[m.currency] || 1;
  return Math.round((amount / rate) * 100) / 100;
}

export function fill(s: string, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce((acc, [k, v]) => acc.split(`{${k}}`).join(String(v)), s);
}

export function getCopy(lang: Lang): Dict {
  return lang === "fr" ? fr : en;
}

/**
 * MAIN PRODUCT PHOTO (static, never a GIF): wide banner at the top of the product page, one per
 * language, and a square crop of it for the shop card. Use NEW file names when replacing them
 * (/products/* is cached for a year).
 */
export const MAIN_PHOTO: Record<Lang, string> = {
  en: "/products/inspect-pen/main-en.webp",
  fr: "/products/inspect-pen/main-fr.webp",
};
export const COVER_PHOTO: Record<Lang, string> = {
  en: "/products/inspect-pen/cover-en.webp",
  fr: "/products/inspect-pen/cover-fr.webp",
};
/** Intrinsic size of the banners (for layout without shift). */
export const MAIN_PHOTO_SIZE = { width: 1600, height: 620 };

export const MEDIA = {
  benefits: [1, 2, 3].map((n) => `/products/inspect-pen/benefit-anim-${n}.webp`),
  before: "/products/inspect-pen/before.webp",
  after: "/products/inspect-pen/after.webp",
  photos: [1, 2, 3, 4, 5].map((n) => `/products/inspect-pen/photo-${n}.webp`),
};

export interface Review {
  name: string; // full name
  city: string;
  country: string; // country name as shown on the card
  stars: 1 | 2 | 3 | 4 | 5;
  date: string; // YYYY-MM-DD
  text: string; // complete review text, exactly as the customer wrote it
  verified?: boolean; // only for reviews matched to a delivered order
}

/**
 * REAL customer reviews only. Intentionally empty: the sample reviews of the design
 * mock-up were fake, so the whole reviews section stays hidden until real ones are added here.
 */
export const REVIEWS: readonly Review[] = [];
