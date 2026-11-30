"use client";

import Image from "next/image";
import { useStore } from "@/context/StoreContext";
import { OrderForm } from "./OrderForm";
import { StickyCta } from "./StickyCta";
import {
  DEFAULT_MARKET,
  formatMoney,
  getCopy,
  isSupportedCountry,
  pageLang,
  resolveMarket,
  type Img,
  type Lang,
} from "./market";

/**
 * Full-width image: fills the page column (w-full), natural height (h-auto).
 * Pass `ratio` only for fixed-ratio frames (e.g. side-by-side comparison).
 */
function Pic({
  src,
  alt,
  width,
  height,
  ratio,
  priority,
  unoptimized,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  ratio?: string;
  priority?: boolean;
  unoptimized?: boolean;
}) {
  if (ratio || !width || !height) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-white ${ratio ?? "aspect-[4/3]"}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          unoptimized={unoptimized}
          sizes="(min-width: 768px) 384px, 50vw"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      unoptimized={unoptimized}
      sizes="(min-width: 768px) 768px, 100vw"
      className="h-auto w-full rounded-xl bg-white object-cover"
    />
  );
}

/** Image with its benefit-driven title and description underneath. */
function Figure({
  img,
  unoptimized,
}: {
  img: Img;
  unoptimized?: boolean;
}) {
  const { title, text, ...pic } = img;
  return (
    <figure>
      <Pic {...pic} unoptimized={unoptimized} />
      {title || text ? (
        <figcaption className="mt-2 px-1">
          {title ? (
            <h3 className="text-lg font-bold leading-snug text-[var(--fg)]">
              {title}
            </h3>
          ) : null}
          {text ? (
            <p className="mt-1 text-base text-[var(--muted)]">{text}</p>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Country and language follow the shopper's choice in the site header
 * (country selector -> prices in the local currency, language selector ->
 * page text). `?country=XX` / `?lang=en|fr` in the URL win, for ad links.
 */
export function Landing({
  urlCountry,
  urlLang,
}: {
  urlCountry?: string;
  urlLang?: Lang;
}) {
  const store = useStore();

  // Before the store has hydrated, render exactly what the server rendered.
  const storeCountry = store.hydrated ? store.country : undefined;
  const countryCode = isSupportedCountry(urlCountry)
    ? urlCountry
    : isSupportedCountry(storeCountry)
      ? storeCountry
      : DEFAULT_MARKET;
  const market = resolveMarket(countryCode);
  const lang: Lang =
    urlLang ??
    pageLang(
      store.hydrated && store.localeManual ? store.locale : undefined,
      market.country,
    );

  const copy = getCopy(lang);
  const price = formatMoney(market.packs[0].price, market, lang);

  return (
    <main
      dir="ltr"
      lang={copy.htmlLang}
      className="mx-auto w-full max-w-md px-4 pb-24 pt-4 md:grid md:max-w-5xl md:grid-cols-2 md:gap-x-10 md:pt-6"
    >
      {/* 1. Hook, then the main product image (Mobile First) */}
      <section aria-labelledby="sw-title" className="md:col-start-1 md:row-start-1">
        <h1
          id="sw-title"
          className="text-2xl font-bold leading-tight text-[var(--fg)] md:text-3xl"
        >
          {copy.hook}
        </h1>
        <div className="mt-4 md:mx-auto md:max-w-[340px]">
          <Pic
            src="/products/socket-wrench-main.webp"
            alt={copy.imageAlt}
            width={800}
            height={800}
            priority
          />
        </div>
        <p className="mt-3 text-base text-[var(--muted)]">{copy.tagline}</p>
        <p className="mt-3 text-3xl font-bold text-[var(--accent-dark)]">
          {price}
        </p>
        <a
          href="#order"
          className="mt-4 flex w-full items-center justify-center rounded-xl bg-[var(--accent)] px-6 py-4 text-base font-bold text-white md:inline-flex md:w-auto"
        >
          {copy.cta}
        </a>
      </section>

      {/* 2. The problem */}
      <section className="mt-10 md:col-span-2 md:mx-auto md:w-full md:max-w-3xl" aria-labelledby="sw-problem">
        <h2 id="sw-problem" className="text-xl font-bold text-[var(--fg)]">
          {copy.problemTitle}
        </h2>
        <p className="mt-1 text-base text-[var(--muted)]">{copy.problemText}</p>
        <div className="mt-3 space-y-6">
          {copy.problemImages.map((img) => (
            <Figure key={img.src} img={img} />
          ))}
        </div>
      </section>

      {/* 3. The solution: image and benefits */}
      <section className="mt-10 md:col-span-2 md:mx-auto md:w-full md:max-w-3xl" aria-labelledby="sw-solution">
        <h2 id="sw-solution" className="text-xl font-bold text-[var(--fg)]">
          {copy.solutionTitle}
        </h2>
        <div className="mt-3">
          <Figure img={copy.solutionImage} />
        </div>
        <h3 className="mt-6 text-lg font-bold text-[var(--fg)]">
          {copy.benefitsTitle}
        </h3>
        <ul className="mt-3 space-y-3">
          {copy.benefits.map((b) => (
            <li key={b.title} className="rounded-xl bg-white p-4">
              <h4 className="text-base font-bold text-[var(--fg)]">
                <span aria-hidden className="mr-2 text-[var(--accent)]">
                  ✓
                </span>
                {b.title}
              </h4>
              <p className="mt-1 text-base text-[var(--muted)]">{b.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Packs + order form, middle of the page (key resets the form when market or language changes) */}
      <section
        id="order"
        className="mt-10 rounded-2xl bg-[var(--sand)] p-5 text-center md:col-start-2 md:row-start-1 md:mt-0 md:self-start"
      >
        <h2 className="text-xl font-bold text-[var(--fg)]">{copy.orderTitle}</h2>
        <div className="mt-4">
          <OrderForm
            key={`${market.key}-${lang}`}
            marketKey={market.key}
            lang={lang}
          />
        </div>
      </section>

      {/* 5. The single animation and the uses */}
      <section className="mt-10 md:col-span-2 md:mx-auto md:w-full md:max-w-3xl" aria-labelledby="sw-demo">
        <h2 id="sw-demo" className="text-xl font-bold text-[var(--fg)]">
          {copy.demoTitle}
        </h2>
        <div className="mt-3">
          {/* The only animated file on the page: not optimized, to keep motion. */}
          <Figure img={copy.demo} unoptimized />
        </div>
        <div className="mt-6">
          <Figure img={copy.uses} />
        </div>
      </section>

      {/* 6. Toolbox vs one compact tool */}
      <section className="mt-10 md:col-span-2 md:mx-auto md:w-full md:max-w-3xl" aria-labelledby="sw-compare">
        <h2 id="sw-compare" className="text-xl font-bold text-[var(--fg)]">
          {copy.compareTitle}
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[copy.compareBefore, copy.compareAfter].map((c) => (
            <figure key={c.src}>
              <Pic src={c.src} alt={c.alt} ratio="aspect-[4/3]" />
              <figcaption className="mt-1 text-center">
                <span className="block text-sm font-bold text-[var(--fg)]">
                  {c.label}
                </span>
                {c.text ? (
                  <span className="mt-0.5 block text-sm text-[var(--muted)]">
                    {c.text}
                  </span>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Sticky CTA, mobile only */}
      <StickyCta label={copy.cta} targetId="order" />
    </main>
  );
}
