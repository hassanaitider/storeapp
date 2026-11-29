import type { Metadata } from "next";
import Image from "next/image";
import { formatLocalAmount } from "@/lib/currency";
import { PACKS } from "@/components/test-organizer/packs";
import { OrderForm } from "@/components/test-organizer/OrderForm";
import { StickyCta } from "@/components/test-organizer/StickyCta";

export const metadata: Metadata = {
  title: "Test Organizer",
  description: "Page de test indépendante — organisateur de rangement.",
  robots: { index: false, follow: false },
};

const FEATURES = [
  {
    image: "/products/storage-organizer-features-optimized.webp",
    title: "Tout à portée de main",
    text: "Des compartiments pensés pour ranger et retrouver vos affaires en un clin d'œil.",
  },
  {
    image: "/products/storage-organizer-foldable-optimized.webp",
    title: "Pliable et compact",
    text: "Il se plie quand vous n'en avez pas besoin et ne prend presque aucune place.",
  },
  {
    image: "/products/storage-organizer-stack-optimized.webp",
    title: "Empilable",
    text: "Superposez plusieurs unités pour gagner de la place sans perdre en accessibilité.",
  },
];

export default async function TestOrganizerPage() {
  const price = formatLocalAmount(PACKS[0].priceXOF, "XOF", "fr");
  return (
    <main
      dir="ltr"
      lang="fr"
      className="mx-auto w-full max-w-md px-4 pb-24 pt-4 md:max-w-3xl md:pt-8"
    >
      {/* 1. Image first, then title (Mobile First) */}
      <section aria-labelledby="to-title">
        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-2xl bg-white md:max-w-md">
          <Image
            src="/products/storage-organizer-after-optimized.webp"
            alt="Organisateur de rangement"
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
          Organisateur de rangement
        </h1>
        <p className="mt-2 text-base text-[var(--muted)]">
          Un espace net, une maison plus simple. Paiement à la livraison.
        </p>
        <p className="mt-3 text-3xl font-bold text-[var(--accent-dark)]">
          {price}
        </p>
        <a
          href="#commander"
          className="mt-4 flex w-full items-center justify-center rounded-xl bg-[var(--accent)] px-6 py-4 text-base font-bold text-white md:w-auto md:inline-flex"
        >
          Commander maintenant
        </a>
      </section>

      {/* 2. Before / after */}
      <section className="mt-10" aria-label="Avant et après">
        <div className="grid grid-cols-2 gap-2">
          {[
            {
              src: "/products/storage-organizer-before-optimized.webp",
              label: "Avant",
            },
            {
              src: "/products/storage-organizer-after-optimized.webp",
              label: "Après",
            },
          ].map((item) => (
            <figure key={item.label} className="relative">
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
          className="text-xl font-bold text-[var(--fg)]"
        >
          Découvrez-le en un coup d&apos;œil
        </h2>
        <div className="relative mx-auto mt-3 aspect-square w-full overflow-hidden rounded-xl bg-white md:max-w-sm">
          <Image
            src="/products/organizer-demo.gif"
            alt="Démonstration animée de l'organisateur de rangement : avant, fonctions, pliage, empilage et résultat"
            fill
            unoptimized
            sizes="(min-width: 768px) 384px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* 4. Features */}
      <section className="mt-10 space-y-8" aria-label="Avantages">
        {FEATURES.map((f) => (
          <article key={f.title}>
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

      {/* 5. Order anchor (checkout is intentionally not wired: test page) */}
      <section
        id="commander"
        className="mt-10 rounded-2xl bg-[var(--sand)] p-5 text-center"
      >
        <h2 className="text-xl font-bold text-[var(--fg)]">
          Livraison rapide · Paiement à la livraison
        </h2>
        <div className="mt-4">
          <OrderForm country="SN" />
        </div>
      </section>

      {/* Sticky CTA, mobile only */}
      <StickyCta label="Commander maintenant" />
    </main>
  );
}
