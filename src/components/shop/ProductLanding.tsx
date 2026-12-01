"use client";

import { Check, ChevronDown, Star } from "lucide-react";
import { useT } from "@/hooks/useT";
import { pickList, pickText } from "@/lib/localized";
import type { Locale, Product } from "@/lib/types";
import { isGifUrl } from "@/components/shop/ProductMediaGallery";
import { ProductHtmlBody } from "@/components/shop/ProductHtmlBody";
import { htmlToPlain } from "@/lib/rich-html";
import { ProductImage, productCoverSrc } from "@/components/shop/ProductImage";
import { AutoplayVideo } from "@/components/shop/MiniCameraStory";

function mediaPack(images: string[] | undefined) {
  const list = images?.filter(Boolean) ?? [];
  const gif = list.find((u) => isGifUrl(u));
  const stills = list.filter((u) => !isGifUrl(u)).slice(0, 3);
  while (stills.length < 3 && list.length) {
    const fill = list.find((u) => !isGifUrl(u)) ?? list[0];
    if (!fill) break;
    stills.push(fill);
    if (stills.length >= 3) break;
  }
  return { gif, stills: stills.slice(0, 3) };
}

function StoryMedia({
  src,
  alt,
  badge,
}: {
  src: string;
  alt: string;
  badge?: string;
}) {
  const gif = isGifUrl(src);
  return (
    <div className="media-slot media-slot--story relative overflow-hidden rounded-[1.25rem] border border-sand-200 bg-sand-50 shadow-[0_12px_40px_rgba(14,34,29,0.06)]">
      <ProductImage
        src={src}
        alt={alt}
        width={1200}
        height={1200}
        className="media-full max-h-[min(70vh,42rem)] w-full"
      />
      {(badge || gif) && (
        <span className="absolute start-3 top-3 rounded bg-ink-900/80 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">
          {badge ?? "GIF"}
        </span>
      )}
    </div>
  );
}

/** Detailed story: GIF + image between each paragraph */
export function ProductDetailSections({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const t = useT();
  const landing = product.landing;
  const details = pickList(product, "details", locale);
  const benefits = pickList(landing, "benefits", locale);
  const cover = productCoverSrc(product.images, product.coverImage);
  const { gif, stills } = mediaPack(product.images);

  if (!landing?.sections?.length) {
    if (!details.length) return null;
    return (
      <section className="mt-12 space-y-6">
        <h2 className="product-section-title text-ink-900">
          {t.product.details}
        </h2>
        <ul className="space-y-3">
          {details.map((d) => (
            <li key={d} className="flex items-start gap-3 text-ink-800">
              <Check className="mt-1 h-5 w-5 shrink-0 text-brand-600" />
              <span className="product-body">{d}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <div className="mt-14 space-y-16 sm:space-y-20">
      <h2 className="product-section-title text-center text-ink-900 sm:text-start">
        {t.product.description}
      </h2>

      {landing.video ? (
        <section className="mx-auto max-w-3xl">
          <h3 className="product-section-title text-ink-900">
            {locale === "ar"
              ? "شاهده عن قرب"
              : locale === "es"
                ? "Mírala de cerca"
                : locale === "fr"
                ? "Regardez-le de près"
                : "See it up close"}
          </h3>
          <div className="mt-5 aspect-video w-full overflow-hidden rounded-[1.25rem] border border-sand-200 bg-ink-900 shadow-[0_12px_40px_rgba(14,34,29,0.08)]">
            <AutoplayVideo src={landing.video.src} poster={landing.video.poster} />
          </div>
        </section>
      ) : null}

      {gif ? (
        <section className="mx-auto max-w-3xl animate-fade-up space-y-4">
          <StoryMedia
            src={gif}
            alt={pickText(product, "name", locale)}
            badge="GIF"
          />
          <p className="px-1 text-center text-sm text-[var(--muted)] sm:text-start">
            {locale === "ar"
              ? "معاينة متحركة للمنتج"
              : locale === "es"
                ? "Vista previa animada del producto"
                : locale === "fr"
                ? "Aperçu animé du produit"
                : "Animated product preview"}
          </p>
        </section>
      ) : null}

      {landing.sections.map((section, i) => {
        const title = pickText(section, "title", locale);
        const body = pickText(section, "body", locale);
        const image =
          section.image ?? stills[i] ?? stills[i % Math.max(stills.length, 1)] ?? cover;
        const paragraphs = body
          .split(/(?<=[.!?؟。])\s+/)
          .map((p) => p.trim())
          .filter(Boolean);
        const first = paragraphs[0] ?? body;
        const rest = paragraphs.slice(1).join(" ");

        return (
          <section
            key={`${title}-${i}`}
            className="mx-auto max-w-3xl space-y-5 animate-fade-up"
            style={{ animationDelay: `${Math.min(i, 4) * 60}ms` }}
          >
            <div className="px-1">
              <h3 className="product-section-title text-ink-900">{title}</h3>
              <p className="product-body mt-3 text-[var(--muted)]">{first}</p>
            </div>
            {image ? (
              <StoryMedia src={image} alt={title} />
            ) : null}
            {rest ? (
              <p className="product-body px-1 text-[var(--muted)]">{rest}</p>
            ) : null}
          </section>
        );
      })}

      {details.length > 0 && (
        <section className="mx-auto max-w-3xl">
          <h3 className="product-section-title text-ink-900">
            {t.product.details}
          </h3>
          <ul className="mt-5 space-y-3">
            {details.map((d) => (
              <li key={d} className="flex items-start gap-3 text-ink-800">
                <Check className="mt-1 h-5 w-5 shrink-0 text-brand-600" />
                <span className="product-body">{d}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {benefits.length > 0 && (
        <section className="mx-auto max-w-3xl">
          <h3 className="product-section-title text-ink-900">
            {t.product.whyBuy}
          </h3>
          <ul className="mt-5 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-ink-800">
                <Check className="mt-1 h-5 w-5 shrink-0 text-brand-600" />
                <span className="product-body">{b}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {landing.reviews?.length ? (
        <section id="opiniones" className="mx-auto max-w-3xl scroll-mt-24">
          <h3 className="product-section-title text-ink-900">
            {locale === "ar"
              ? "آراء مشترين لنفس الموديل"
              : locale === "es"
                ? "Opiniones de compradores de este mismo modelo"
                : locale === "fr"
                ? "Avis d'acheteurs de ce même modèle"
                : "Reviews from buyers of this same model"}
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {landing.reviews.map((review, i) => {
              const text =
                locale === "ar"
                  ? review.textAr
                  : locale === "es"
                    ? review.textEs ?? review.textEn
                    : locale === "fr"
                    ? review.textFr ?? review.textEn
                    : review.textEn;
              return (
                <li
                  key={`${review.name}-${i}`}
                  className="rounded-2xl border border-sand-200 bg-white p-4 shadow-[0_6px_20px_rgba(14,34,29,0.05)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-ink-900" dir="ltr">
                      {review.name}
                    </span>
                    {review.countryAr || review.countryEn ? (
                      <span className="text-xs text-[var(--muted)]">
                        {locale === "ar"
                            ? review.countryAr
                            : locale === "fr"
                              ? review.countryFr ?? review.countryEn
                              : review.countryEn}
                      </span>
                    ) : null}
                  </div>
                  {typeof review.stars === "number" ? (
                    <div className="mt-1 flex gap-0.5" aria-label={`${review.stars}/5`}>
                      {Array.from({ length: 5 }, (_, s) => (
                        <Star
                          key={s}
                          className={`h-4 w-4 ${
                            s < (review.stars ?? 0)
                              ? "fill-amber-400 text-amber-400"
                              : "text-sand-300"
                          }`}
                        />
                      ))}
                    </div>
                  ) : null}
                  {text || typeof review.stars === "number" ? (
                    <p className="product-body mt-2 text-sm text-ink-800">
                      {text ??
                        (locale === "ar"
                          ? `تقييم ${review.stars} نجوم بدون تعليق.`
                          : locale === "fr"
                  ? `Note de ${review.stars} étoiles, sans commentaire.`
                  : `${review.stars}-star rating, no comment.`)}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="mx-auto max-w-3xl rounded-[1.25rem] bg-sand-100/90 px-5 py-8 sm:px-7">
        <h3 className="product-section-title">{t.product.shipping}</h3>
        <div className="product-body mt-4 space-y-3 text-[var(--muted)]">
          <p>{t.product.freeDelivery}</p>
          <p>{t.product.codAvailable}</p>
          <p>{t.product.returnPolicy}</p>
        </div>
      </section>

      {landing.faq.length > 0 && (
        <section className="mx-auto max-w-3xl">
          <h3 className="product-section-title">{t.product.faq}</h3>
          <div className="mt-5 divide-y divide-sand-200 border-y border-sand-200">
            {landing.faq.map((item) => {
              const q = pickText(item, "question", locale);
              const a = pickText(item, "answer", locale);
              return (
                <details key={q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[length:var(--text-base)] font-bold text-ink-900">
                    {q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-brand-600 transition group-open:rotate-180" />
                  </summary>
                  <p className="product-body mt-3 text-[var(--muted)]">{a}</p>
                </details>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

/** Short intro under the main image */
export function ProductBriefDescription({
  product,
  locale,
  hideHeadline,
}: {
  product: Product;
  locale: Locale;
  /** The page already shows the headline as its H1 */
  hideHeadline?: boolean;
}) {
  const landing = product.landing;
  if (landing) {
    const headline = pickText(landing, "headline", locale);
    const intro = pickText(landing, "intro", locale);
    return (
      <section className="mx-auto max-w-3xl space-y-3">
        {hideHeadline ? null : (
          <h2 className="product-section-title text-ink-900">{headline}</h2>
        )}
        <p className="product-lead text-[var(--muted)]">{intro}</p>
      </section>
    );
  }

  const desc = pickText(product, "description", locale);
  return (
    <section className="mx-auto max-w-3xl">
      <ProductHtmlBody html={desc} fallback={htmlToPlain(desc)} />
    </section>
  );
}

/** @deprecated Prefer ProductBriefDescription + ProductDetailSections */
export function ProductLanding({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  return (
    <>
      <ProductBriefDescription product={product} locale={locale} />
      <ProductDetailSections product={product} locale={locale} />
    </>
  );
}
