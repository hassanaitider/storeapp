import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SEED_PRODUCTS } from "@/lib/seed";
import {
  isSpanishMarket,
  isStoreMarket,
  localeForCountry,
} from "@/lib/countries";
import { pickText } from "@/lib/localized";
import type { CountryCode } from "@/lib/types";

type Params = Promise<{ country: string; slug: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { country, slug } = await params;
  const code = country.toUpperCase() as CountryCode;
  if (!isStoreMarket(code)) return {};
  const product =
    SEED_PRODUCTS.find(
      (p) => p.slug === decodeURIComponent(slug) && p.availableIn?.includes(code)
    ) ?? SEED_PRODUCTS.find((p) => p.slug === decodeURIComponent(slug));
  if (!product) return {};
  const spanish = isSpanishMarket(code);
    const locale = localeForCountry(code);
    const name =
      locale === "en" || locale === "fr"
        ? pickText(product, "name", locale)
        : spanish
          ? product.nameEs ?? product.nameEn
          : "Smart Shop";
    const tagline =
      locale === "en"
        ? "Free delivery · Cash on delivery"
        : spanish
          ? "Envío gratis · Pago contra entrega"
          : "Livraison gratuite · Paiement à la livraison";
  return {
    title: spanish ? `${name} — ${tagline}` : { absolute: `${name} — ${tagline}` },
    openGraph: {
      title: name,
      images: product.images?.[0] ? [{ url: product.images[0] }] : undefined,
    },
  };
}

export default function CountryProductLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
