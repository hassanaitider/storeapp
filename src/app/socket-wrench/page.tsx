import type { Metadata } from "next";
import Image from "next/image";
import { OrderForm } from "@/components/socket-wrench/OrderForm";
import { StickyCta } from "@/components/socket-wrench/StickyCta";
import { formatMoney, resolveMarket } from "@/components/socket-wrench/market";

export const metadata: Metadata = {
  title: "Socket Wrench",
  description: "Standalone test landing page: universal socket wrench.",
  robots: { index: false, follow: false },
};

export default async function SocketWrenchPage({
  searchParams,
}: {
  searchParams: Promise<{ country?: string | string[] }>;
}) {
  const market = resolveMarket((await searchParams).country);
  const { copy } = market;
  const price = formatMoney(market.packs[0].price, market);

  return (
    <main
      dir="ltr"
      lang={copy.htmlLang}
      className="mx-auto w-full max-w-md px-4 pb-24 pt-4 md:max-w-3xl md:pt-8"
    >
      {/* 1. Image first, then the hook (Mobile First) */}
      <section aria-labelledby="sw-title">
        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl bg-white md:max-w-md">
          <Image
            src="/products/socket-wrench-main.png"
            alt={copy.imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 448px, 100vw"
            className="object-contain p-4"
          />
        </div>
        <h1
          id="sw-title"
          className="mt-4 text-2xl font-bold leading-tight text-[var(--fg)] md:text-4xl"
        >
          {copy.hook}
        </h1>
        <p className="mt-2 text-base text-[var(--muted)]">{copy.tagline}</p>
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

      {/* 2. Core benefits */}
      <section className="mt-10" aria-labelledby="sw-benefits">
        <h2 id="sw-benefits" className="text-xl font-bold text-[var(--fg)]">
          {copy.benefitsTitle}
        </h2>
        <ul className="mt-4 space-y-3">
          {copy.benefits.map((b) => (
            <li key={b.title} className="rounded-xl bg-white p-4">
              <h3 className="text-base font-bold text-[var(--fg)]">
                <span aria-hidden className="mr-2 text-[var(--accent)]">
                  ✓
                </span>
                {b.title}
              </h3>
              <p className="mt-1 text-base text-[var(--muted)]">{b.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-3">
          {copy.demoImages.map((img) => (
            <div
              key={img.src}
              className="relative mx-auto aspect-square w-full overflow-hidden rounded-xl bg-white md:max-w-sm"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                unoptimized
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 3. Packs + order form (key resets the form when the market changes) */}
      <section
        id="order"
        className="mt-10 rounded-2xl bg-[var(--sand)] p-5 text-center"
      >
        <h2 className="text-xl font-bold text-[var(--fg)]">{copy.orderTitle}</h2>
        <div className="mt-4">
          <OrderForm key={market.key} marketKey={market.key} />
        </div>
      </section>

      {/* Sticky CTA, mobile only */}
      <StickyCta label={copy.cta} targetId="order" />
    </main>
  );
}
