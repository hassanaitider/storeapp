"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useT } from "@/hooks/useT";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { STORE_MARKETS, getCountry, isFrenchMarket } from "@/lib/countries";
import { CURRENCIES, getCurrency } from "@/lib/currency";
import type { CountryCode, CurrencyCode, Locale } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useT();
  const {
    locale,
    setLocale,
    currency,
    setCurrency,
    country,
    setCountry,
    cartCount,
    geoReady,
    geoLockedCountry,
  } = useStore();
  const selectableMarkets = geoLockedCountry
    ? STORE_MARKETS.filter((c) => c.code === geoLockedCountry)
    : STORE_MARKETS;
  // Shoppers are locked to their IP market; only the admin (never locked) gets the pickers.
  const lockedShopper = geoLockedCountry !== null;
  const [open, setOpen] = useState(false);
  const currencyInfo = getCurrency(currency);
  const market = getCountry(country);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/shop", label: t.nav.shop },
    { href: "/#categories", label: t.nav.categories },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-sand-200/80 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <BrandLogo size="sm" className={geoLockedCountry ? "shrink-0" : undefined} />

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-800/80 transition hover:text-brand-600"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {lockedShopper || isFrenchMarket(country) ? null : (
            <select
              aria-label={t.common.language}
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="w-[5.6rem] truncate rounded-md border border-sand-300 bg-white/80 px-2 py-1.5 text-xs font-medium text-ink-800 sm:w-[6.75rem] sm:text-sm"
            >
              <option value="ar">العربية</option>
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
            </select>
          )}

          {lockedShopper ? null : (
          <select
            aria-label={t.common.country}
            value={country}
            onChange={(e) => setCountry(e.target.value as CountryCode, true)}
            className={cn(
              "w-[7.25rem] truncate rounded-md border border-sand-300 bg-white/80 px-2 py-1.5 text-xs font-medium text-ink-800 sm:w-[12rem] sm:text-sm",
              !geoReady && "opacity-60"
            )}
            title={
              locale === "ar"
                ? "اختر سوقك (الدولة)"
                : locale === "fr"
                  ? "Choisissez votre marché (pays)"
                  : "Choose your market (country)"
            }
          >
            {selectableMarkets.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag}{" "}
                {locale === "ar"
                  ? c.nameAr
                  : locale === "es"
                    ? c.nameEs ?? c.nameEn
                    : locale === "fr"
                      ? c.nameFr ?? c.nameEn
                    : c.nameEn}
              </option>
            ))}
          </select>
          )}

          {lockedShopper ? null : (
            <select
              aria-label={t.common.currency}
              value={currency}
              onChange={(e) =>
                setCurrency(e.target.value as CurrencyCode, true)
              }
              className={cn(
                "hidden w-[7.75rem] truncate rounded-md border border-sand-300 bg-white/80 px-2 py-1.5 text-sm font-medium text-ink-800 sm:block",
                !geoReady && "opacity-60"
              )}
              title={
                locale === "ar"
                  ? "اختر العملة يدوياً"
                  : locale === "fr"
                    ? "Choisissez la devise"
                    : "Choose currency manually"
              }
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} · {locale === "ar" ? c.symbol : c.code}
                </option>
              ))}
            </select>
          )}

          <Link
            href="/cart"
            className="relative inline-flex rounded-full bg-brand-700 p-2.5 text-white shadow-sm transition hover:bg-brand-600"
            aria-label={t.nav.cart}
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sand-400 px-1 text-[10px] font-bold text-ink-900">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="inline-flex rounded-md p-2 text-ink-800 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "border-t border-sand-200 bg-white/95 md:hidden",
          open ? "block animate-fade-in" : "hidden"
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-800 hover:bg-brand-50"
            >
              {l.label}
            </Link>
          ))}
          <p className="px-3 pt-2 text-xs text-[var(--muted)]">
            {locale === "ar"
              ? "سوقك"
              : locale === "es"
                ? "Mercado"
                : locale === "fr"
                  ? "Marché"
                  : "Market"}:{" "}
            {market.flag}{" "}
            {locale === "ar"
              ? market.nameAr
              : locale === "es"
                ? market.nameEs ?? market.nameEn
                : locale === "fr"
                  ? market.nameFr ?? market.nameEn
                  : market.nameEn}{" "}
            · {currency} (
            {currencyInfo.symbol})
          </p>
        </nav>
      </div>
    </header>
  );
}
