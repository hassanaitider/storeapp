import type { CountryCode } from "@/lib/types";

import { AFRICAN_STORE_MARKET_CODES } from "@/lib/countries";

/** The additional pixel is enabled in all African storefront markets. */
export const LATAM_PIXEL_ID = "964436486676478";
export const ARAB_PIXEL_ID = "2098415630739868";
export const ENGLISH_PIXEL_ID = "1564586642139980";
export const BASE_PIXEL_IDS = [LATAM_PIXEL_ID, ARAB_PIXEL_ID];
export const ALL_PIXEL_IDS = [...BASE_PIXEL_IDS, ENGLISH_PIXEL_ID];

export function pixelIdsForCountry(country: CountryCode): string[] {
  return AFRICAN_STORE_MARKET_CODES.includes(country)
    ? [...BASE_PIXEL_IDS, ENGLISH_PIXEL_ID]
    : [...BASE_PIXEL_IDS];
}

let activePixelIds: string[] | null = null;

export function setActivePixelCountry(country: CountryCode): void {
  activePixelIds = pixelIdsForCountry(country);
}

export function getActivePixelIds(): string[] {
  // Until a market is known, preserve the existing two-pixel behavior.
  return activePixelIds ?? [...BASE_PIXEL_IDS];
}
