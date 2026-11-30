"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { localeForCountry } from "@/lib/countries";

const DONE_KEY = "auto-locale-v1";

/**
 * Language from the visitor's browser, applied once on the first visit.
 *
 * Location already decides the language (localeForCountry): French in the
 * French-speaking markets, English in the English-speaking ones, never mixed.
 * The browser language only matters where the market default is Arabic
 * (Morocco and the other Arabic-default markets): a shopper whose browser is
 * set to French gets the French storefront there.
 *
 * It uses the same setLocale as the header language selector, so the visitor
 * can still switch afterwards and the choice sticks. Runs after mount and
 * after country detection, so it never causes a hydration mismatch or acts on
 * a country that was only a placeholder. Skips the admin area.
 */
export function AutoLocale() {
  const { hydrated, geoReady, country, locale, localeManual, setLocale } =
    useStore();
  const pathname = usePathname();

  useEffect(() => {
    if (!hydrated || !geoReady || localeManual) return;
    if (pathname?.startsWith("/admin")) return;
    try {
      if (window.localStorage.getItem(DONE_KEY) === "1") return;
      window.localStorage.setItem(DONE_KEY, "1");
    } catch {
      // storage unavailable: still apply once for this page view
    }
    const first = (
      navigator.languages?.[0] ??
      navigator.language ??
      ""
    ).toLowerCase();
    if (
      first.startsWith("fr") &&
      localeForCountry(country) === "ar" &&
      locale !== "fr"
    ) {
      setLocale("fr");
    }
  }, [hydrated, geoReady, country, locale, localeManual, pathname, setLocale]);

  return null;
}
