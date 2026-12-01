"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { OrderForm } from "./OrderForm";
import { StickyCta } from "./StickyCta";
import {
  DEFAULT_MARKET,
  MARKETS,
  formatMoney,
  localizedImage,
  marketForCountry,
  resolveMarket,
} from "./market";

/**
 * Country follows the shopper (store country, set by IP) so French-speaking
 * visitors get their own currency and French copy. `?country=XX` in the URL
 * wins, for ad links and for the market switch at the bottom.
 */
export function Landing({ urlCountry }: { urlCountry?: string }) {
  const store = useStore();
  const fromUrl = marketForCountry(urlCountry?.toUpperCase().replace("-", "_"));
  // Before the store has hydrated, render exactly what the server rendered.
  const fromStore = store.hydrated ? marketForCountry(store.country) : undefined;
  const market = fromUrl ?? fromStore ?? resolveMarket(DEFAULT_MARKET);
  const { copy } = market;
  const price = formatMoney(market.packs[0].price, market);

  return (
    <main
      dir="ltr"
      lang={copy.htmlLang}
      className="mx-auto w-full max-w-md px-4 pb-24 pt-4 md:max-w-3xl md:pt-8"
    >
      {/* 1. Image first, then title (Mobile First) */}
      <section aria-labelledby="to-title">
        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl bg-white md:max-w-md">
          <Image
            src={localizedImage("/products/storage-organizer-after-optimized.webp", market.locale)}
            alt={copy.imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
        <h1
          id="to-title"
          className="mt-4 text-2xl font-bold leading-tight text-[var(--fg)] md:text-4xl"
        >
          {copy.title}
        </h1>
        <p className="mt-2 text-base text-[var(--muted)]">{copy.tagline}</p>
        {/* French-speaking markets: only the pack prices below, no single price here. */}
        {market.locale === "fr" ? null : (
          <p className="mt-3 text-3xl font-bold text-[var(--accent-dark)]">
            {price}
          </p>
        )}
        <a
          href="#order"
          className="mt-4 flex w-full items-center justify-center rounded-xl bg-[var(--accent)] px-6 py-4 text-base font-bold text-white md:w-auto md:inline-flex"
        >
          {copy.cta}
        </a>
      </section>

      {/* 2. Before / after */}
      <section className="mt-10" aria-label={copy.beforeAfterLabel}>
        <div className="grid grid-cols-2 gap-2">
          {[
            {
              src: localizedImage("/products/storage-organizer-before-optimized.webp", market.locale),
              label: copy.before,
            },
            {
              src: localizedImage("/products/storage-organizer-after-optimized.webp", market.locale),
              label: copy.after,
            },
          ].map((item) => (
            <figure key={item.src} className="relative">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(min-width: 768px) 372px, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-1 text-center text-sm font-semibold text-[var(--muted)]">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 3. Product explanation: animated demo */}
      <section className="mt-10" aria-labelledby="to-demo-title">
        <h2
          id="to-demo-title"
          className="text-center text-xl font-bold text-[var(--fg)]"
        >
          {copy.demoTitle}
        </h2>
        <div className="relative mx-auto mt-3 aspect-square w-full max-w-sm overflow-hidden rounded-xl bg-white">
          <Image
            src={market.locale === "fr" ? "/products/organizer-demo-fr.gif" : "/products/organizer-demo.gif"}
            alt={copy.demoAlt}
            fill
            unoptimized
            sizes="(min-width: 768px) 384px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* 4. Features */}
      <section className="mt-10 space-y-8">
        {copy.features.map((f) => (
          <article key={f.image}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
              <Image
                src={f.image}
                alt={f.title}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
            <h2 className="mt-3 text-xl font-bold text-[var(--fg)]">{f.title}</h2>
            <p className="mt-1 text-base text-[var(--muted)]">{f.text}</p>
          </article>
        ))}
      </section>

      {/* 5. Order (key resets the form when the market changes) */}
      <section
        id="order"
        className="mt-10 rounded-2xl bg-[var(--sand)] p-5 text-center"
      >
        <h2 className="text-xl font-bold text-[var(--fg)]">{copy.orderTitle}</h2>
        <div className="mt-4">
          <OrderForm key={market.key} marketKey={market.key} />
        </div>
      </section>

      {/* Market switch (test page) */}
      <nav
        aria-label={copy.marketLabel}
        className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm"
      >
        <span className="text-[var(--muted)]">{copy.marketLabel}:</span>
        {Object.values(MARKETS).map((m) => (
          <Link
            key={m.key}
            href={`/test-organizer?country=${m.key}`}
            aria-current={m.key === market.key ? "page" : undefined}
            className={`rounded-full px-3 py-1.5 font-semibold ${
              m.key === market.key
                ? "bg-[var(--accent)] text-white"
                : "bg-white text-[var(--fg)]"
            }`}
          >
            {m.switchLabel}
          </Link>
        ))}
      </nav>

      {/* Sticky CTA, mobile only */}
      <StickyCta label={copy.cta} targetId="order" />
    </main>
  );
}
