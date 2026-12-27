"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useStore } from "@/context/StoreContext";
import { trackViewContent } from "@/lib/fb";
import { OrderForm } from "./OrderForm";
import {
  INSPECT_PEN_ID,
  MAIN_PHOTO,
  MAIN_PHOTO_SIZE,
  MEDIA,
  REVIEWS,
  comparePrice,
  fill,
  getCopy,
  money,
  resolveMarket,
  isSupportedCountry,
  savePct,
  toUSD,
  type Market,
  type Review,
} from "./market";

const SECTION = "mx-auto max-w-5xl px-4 py-12";

/**
 * Standalone InspectPro landing (Mobile First): image + title first, then the price with the
 * BuyBox (COD order form, #order) directly under it, then the rest, then a bottom button that
 * scrolls back up to #order. `?country=XX` wins over the store's detected country (ad links).
 */
export function Landing({ urlCountry }: { urlCountry?: string }) {
  const store = useStore();
  // Before the store has hydrated, render exactly what the server rendered.
  const storeCountry = store.hydrated ? store.country : undefined;
  const code = isSupportedCountry(urlCountry)
    ? urlCountry
    : isSupportedCountry(storeCountry)
      ? storeCountry
      : undefined;
  const market = resolveMarket(code);
  const t = getCopy(market.lang);

  const viewed = useRef<string | null>(null);
  useEffect(() => {
    if (viewed.current === market.country) return;
    viewed.current = market.country;
    trackViewContent({
      content_name: t.hero.title,
      content_ids: [INSPECT_PEN_ID],
      value: toUSD(market.price, market),
      currency: "USD",
    });
  }, [market, t.hero.title]);

  return (
    <main lang={market.lang} dir="ltr" className="overflow-x-hidden pb-6">
      <Hero market={market} />

      <section className="border-y border-slate-100 bg-slate-50">
        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-4 py-5 text-center text-sm font-semibold text-slate-700 md:grid-cols-4">
          {t.trust.map((label) => (
            <li key={label} className="flex items-center justify-center gap-2">
              <span aria-hidden className="text-green-600">✓</span>
              {label}
            </li>
          ))}
        </ul>
      </section>

      <section className={SECTION}>
        <h2 className="text-center text-2xl font-extrabold md:text-3xl">{t.benefits.title}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {t.benefits.items.map((b, i) => (
            <article key={b.t} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              {/* Animated WebP: unoptimized so Next.js does not freeze it into a still frame */}
              <Image src={MEDIA.benefits[i]} alt={b.t} width={360} height={360} unoptimized sizes="(min-width: 768px) 33vw, 100vw" className="aspect-square w-full object-cover" />
              <div className="p-4 text-start">
                <h3 className="text-lg font-bold">{b.t}</h3>
                <p className="mt-1 text-slate-600">{b.d}</p>
              </div>
            </article>
          ))}
        </div>
        <ul className="mx-auto mt-8 max-w-xl space-y-3">
          {t.benefits.bullets.map((x) => (
            <li key={x} className="flex items-start gap-3 text-start">
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <span className="font-medium">{x}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={SECTION}>
        <h2 className="text-center text-2xl font-extrabold md:text-3xl">{t.beforeAfter.title}</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            { src: MEDIA.before, alt: t.beforeAfter.altBefore, label: t.beforeAfter.before, tone: "bg-slate-900" },
            { src: MEDIA.after, alt: t.beforeAfter.altAfter, label: t.beforeAfter.after, tone: "bg-green-600" },
          ].map((f) => (
            <figure key={f.src} className="relative">
              <Image src={f.src} alt={f.alt} width={1000} height={616} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[1000/616] w-full rounded-2xl object-cover shadow-sm" />
              <span className={`absolute start-2 top-2 rounded-md px-2 py-1 text-xs font-bold tracking-wide text-white ${f.tone}`}>{f.label}</span>
            </figure>
          ))}
        </div>
        <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-slate-700">{t.beforeAfter.caption}</p>
        <p className="mx-auto mt-2 text-center text-xs text-slate-500">{t.beforeAfter.note}</p>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center text-2xl font-extrabold md:text-3xl">{t.photos.title}</h2>
          <div className="mt-10 flex flex-col gap-12 md:mt-14 md:gap-16">
            {MEDIA.photos.map((src, i) => {
              const n = i + 1;
              const p = t.photos as Record<string, string>;
              return (
                <div key={src} className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10">
                  <div className={i % 2 === 1 ? "md:order-2" : ""}>
                    <Image src={src} alt={p[`alt${n}`]} width={1000} height={616} sizes="(min-width: 768px) 480px, 100vw" className="aspect-[1000/616] w-full rounded-2xl object-cover shadow-sm" />
                  </div>
                  <div className={i % 2 === 1 ? "md:order-1" : ""}>
                    <span className="text-xs font-bold uppercase tracking-widest text-green-600">0{n}</span>
                    <h3 className="mt-2 text-xl font-bold text-slate-900 md:text-2xl">{p[`headline${n}`]}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">{p[`caption${n}`]}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Reviews market={market} />
      <BottomCta market={market} />
    </main>
  );
}

function Hero({ market }: { market: Market }) {
  const t = getCopy(market.lang);
  return (
    <section className="mx-auto max-w-5xl px-4 pb-10 pt-6 md:pt-10">
      {/* Mobile first: the main photo (static banner) first, then title, price, and the order box right under the price */}
      <Image
        src={MAIN_PHOTO[market.lang]}
        alt={t.hero.title}
        width={MAIN_PHOTO_SIZE.width}
        height={MAIN_PHOTO_SIZE.height}
        priority
        sizes="(min-width: 1024px) 1024px, 100vw"
        className="h-auto w-full rounded-3xl shadow-xl"
      />

      <div className="mx-auto mt-6 max-w-xl text-start md:mt-10">
        <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">{t.hero.title}</h1>
        <p className="mt-3 text-base text-slate-600 sm:text-lg">{t.hero.subtitle}</p>

        <div className="mt-5 flex flex-wrap items-baseline gap-3">
          <span className="text-4xl font-extrabold">{money(market.price, market)}</span>
          <span className="text-lg text-slate-400 line-through">{money(comparePrice(market), market)}</span>
          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700">
            {fill(t.hero.save, { pct: savePct(market) })}
          </span>
        </div>

        {/* BuyBox / checkout: directly under the price */}
        <OrderForm key={market.country} market={market} />

        <p className="mt-3 text-center text-sm text-slate-500">{t.hero.note}</p>
      </div>
    </section>
  );
}

const Stars = ({ n }: { n: number }) => (
  <div className="flex text-amber-400" role="img" aria-label={`${n}/5`}>
    {Array.from({ length: 5 }, (_, i) => (
      <svg key={i} viewBox="0 0 20 20" className={`h-5 w-5 ${i < n ? "fill-current" : "fill-slate-200"}`} aria-hidden="true">
        <path d="m10 1.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8 4.8 17.6l1-5.8L1.5 7.7l5.9-.9L10 1.5Z" />
      </svg>
    ))}
  </div>
);

function formatDate(iso: string, lang: string) {
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
}

/** Full review cards. The whole section is hidden while there are no real reviews. */
function Reviews({ market }: { market: Market }) {
  const t = getCopy(market.lang);
  const list: readonly Review[] = REVIEWS;
  if (list.length === 0) return null;
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-center text-2xl font-extrabold md:text-3xl">{t.reviews.title}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {list.map((r) => (
            <article key={`${r.name}-${r.date}`} className="rounded-2xl bg-white p-5 text-start shadow-sm ring-1 ring-slate-100">
              <header>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <h3 className="font-bold">{r.name}</h3>
                  <Stars n={r.stars} />
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500">
                  <span>{r.city}, {r.country}</span>
                  <time dateTime={r.date}>{formatDate(r.date, market.lang)}</time>
                  {r.verified && (
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                      ✓ {t.reviews.verified}
                    </span>
                  )}
                </p>
              </header>
              <p className="mt-3 break-words text-slate-700">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Very last block: smoothly scrolls back up to the order box (#order). */
function BottomCta({ market }: { market: Market }) {
  const t = getCopy(market.lang);
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <a
        href="#order"
        onClick={(e) => {
          const el = document.getElementById("order");
          if (!el) return;
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          history.replaceState(null, "", "#order");
        }}
        className="block rounded-2xl bg-[var(--accent)] px-6 py-5 text-center text-xl font-extrabold text-white shadow-lg transition hover:bg-[var(--accent-dark)] active:scale-[.98] md:mx-auto md:max-w-md"
      >
        {t.bottomCta.button}
      </a>
      <p className="mt-3 text-center text-sm text-slate-500">{t.hero.note}</p>
    </section>
  );
}
