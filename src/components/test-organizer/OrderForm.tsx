"use client";

import { useState } from "react";
import type { CountryCode } from "@/lib/types";
import { TEST_ORGANIZER_ID } from "@/lib/seed-test-organizer";
import { formatLocalAmount } from "@/lib/currency";
import { PACKS, XOF_PER_USD, packSavingsXOF } from "./packs";

/** Same rule as @/lib/checkout-phone (Morocco = 10 digits); inlined to keep this page standalone. */
function isValidCheckoutPhone(phone: string, country: CountryCode): boolean {
  return (
    Boolean(phone.trim()) &&
    (country !== "MA" || phone.replace(/\D/g, "").length === 10)
  );
}

/**
 * Cash-on-delivery order form for the standalone test landing page.
 *
 * DRY_RUN = true: validates and shows the confirmation, but sends NOTHING.
 * Going live POSTs to /api/orders, which also fires Meta CAPI Lead/Purchase
 * events, so flip this only for a real, registered product.
 */
const DRY_RUN = true;

export function OrderForm({ country }: { country: CountryCode }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [packIndex, setPackIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !city.trim()) {
      setError("Veuillez remplir tous les champs.");
      return;
    }
    if (!isValidCheckoutPhone(phone, country)) {
      setError("Numéro de téléphone invalide.");
      return;
    }
    const pack = PACKS[packIndex];
    setBusy(true);
    try {
      if (!DRY_RUN) {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: `test-organizer-${Date.now()}`,
            country,
            items: [
              {
                productId: TEST_ORGANIZER_ID,
                quantity: pack.quantity,
                lineTotalUSD:
                  Math.round((pack.priceXOF / XOF_PER_USD) * 100) / 100,
              },
            ],
            customer: { name, phone, city, address: "" },
          }),
        });
        if (!res.ok) throw new Error("order_failed");
      }
      setDone(true);
    } catch {
      setError("Une erreur est survenue. Réessayez.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <p className="rounded-xl bg-white p-4 text-center font-semibold text-[var(--accent-dark)]">
        Merci {name} ! Commande de {PACKS[packIndex].label} ({formatLocalAmount(PACKS[packIndex].priceXOF, "XOF", "fr")}). Nous vous appellerons pour confirmer.
        {DRY_RUN && (
          <span className="mt-1 block text-xs font-normal text-[var(--muted)]">
            (Mode test : aucune commande envoyée)
          </span>
        )}
      </p>
    );
  }

  const field =
    "w-full rounded-xl border border-[var(--sand)] bg-white px-4 py-3 text-base outline-none focus:border-[var(--accent)]";

  return (
    <form onSubmit={onSubmit} className="space-y-3 text-left" noValidate>
      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-bold text-[var(--fg)]">
          Choisissez votre pack
        </legend>
        {PACKS.map((pack, i) => {
          const selected = i === packIndex;
          const savings = packSavingsXOF(pack);
          return (
            <label
              key={pack.quantity}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border-2 bg-white px-4 py-3 ${
                selected
                  ? "border-[var(--accent)]"
                  : "border-transparent"
              }`}
            >
              <span className="flex items-center gap-3">
                <input
                  type="radio"
                  name="pack"
                  className="h-5 w-5 accent-[var(--accent)]"
                  checked={selected}
                  onChange={() => setPackIndex(i)}
                />
                <span>
                  <span className="block text-base font-bold text-[var(--fg)]">
                    {pack.label}
                  </span>
                  {savings > 0 && (
                    <span className="block text-xs font-semibold text-[var(--accent-dark)]">
                      Économisez {formatLocalAmount(savings, "XOF", "fr")}
                    </span>
                  )}
                </span>
              </span>
              <span className="text-base font-bold text-[var(--fg)]">
                {formatLocalAmount(pack.priceXOF, "XOF", "fr")}
              </span>
            </label>
          );
        })}
      </fieldset>
      <input
        className={field}
        placeholder="Nom complet"
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className={field}
        placeholder="Téléphone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <input
        className={field}
        placeholder="Ville"
        autoComplete="address-level2"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      {error && (
        <p role="alert" className="text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="flex w-full items-center justify-center rounded-xl bg-[var(--accent)] py-4 text-base font-bold text-white disabled:opacity-60"
      >
        {busy ? "Envoi…" : `Commander · ${formatLocalAmount(PACKS[packIndex].priceXOF, "XOF", "fr")}`}
      </button>
    </form>
  );
}
