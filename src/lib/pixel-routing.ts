import type { CountryCode } from "@/lib/types";
import {
  ALL_PIXEL_IDS as CONFIGURED_PIXEL_IDS,
  ARAB_PIXEL_ID,
  BASE_PIXEL_IDS,
  ENGLISH_PIXEL_ID,
  LATAM_PIXEL_ID,
  pixelIdsForCountry,
} from "@/lib/meta-pixels";
import { isValidCountry } from "@/lib/countries";

export const PIXEL_ARAB = ARAB_PIXEL_ID;
export const PIXEL_LATAM = LATAM_PIXEL_ID;
export const PIXEL_ENGLISH = ENGLISH_PIXEL_ID;
export const ALL_PIXEL_IDS = CONFIGURED_PIXEL_IDS;

export function pixelsForCountry(country: string | null | undefined): string[] {
  const code = country?.toUpperCase() ?? "";
  return isValidCountry(code) ? pixelIdsForCountry(code) : [...BASE_PIXEL_IDS];
}

/** Market of the page being viewed; set on <html data-market> by the layout and StoreProvider. */
export function currentPixelIds(): string[] {
  return pixelsForCountry(
    typeof document === "undefined" ? undefined : document.documentElement.dataset.market
  );
}

export function setPixelMarket(country: CountryCode) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.market = country;
}
