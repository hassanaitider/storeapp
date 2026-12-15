"use client";

import { useState } from "react";
import type { CountryCode } from "@/lib/types";
import { getFbpFbc, markOrderSaved, trackPurchase } from "@/lib/fb";

import {
  MARKETS,
  SOCKET_WRENCH_ID,
  formatMoney,
  packSavings,
  priceUSD,
  getCopy,
  type Lang,
  type MarketKey,
} from "./market";

/** Same rule as @/lib/checkout-phone (Morocco = 10 digits); inlined to keep this page standalone. */
function isValidCheckoutPhone(phone: string, country: CountryCode): boolean {
  return (
    Boolean(phone.trim()) &&
    (country !== "MA" || phone.replace(/\D/g, "").length === 10)
  );
}

/**
 * Cash-on-delivery order form for the standalone socket-wrench landing page.
 *
 * DRY_RUN = false: LIVE. Orders are POSTed to /api/orders, which saves them
 * and fires the Meta CAPI Lead/Purchase events. Set it back to true to
 * validate and show the confirmation without sending anything.
 */
const DRY_RUN = false;

export function OrderForm({
  marketKey,
  lang,
}: {
  marketKey: MarketKey;
  lang: Lang;
}) {
  const market = MARKETS[marketKey];
  const copy = getCopy(lang);
  const { packs, country } = market;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [packIndex, setPackIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const pack = packs[packIndex];
  const packLabel = copy.piece(pack.quantity);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !city.trim()) {
      setError(copy.fillAll);
      return;
    }
    if (!isValidCheckoutPhone(phone, country)) {
      setError(copy.badPhone);
      return;
    }
    setBusy(true);
    try {
      if (!DRY_RUN) {
        // One id shared by the browser Purchase (eventID) and server CAPI (event_id) → Meta dedupes.
        const orderId = `socket-wrench-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        // _fbp / _fbc cookies; if _fbc is missing it is built from ?fbclid= as fb.1.<ts>.<fbclid>.
        const { fbp, fbc } = getFbpFbc();
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: orderId,
            metaPixel: { fbp, fbc, eventSourceUrl: window.location.href },
            country,
            currency: market.currency,
            locale: lang === "fr" ? "fr" : "en",
            totalUSD: priceUSD(market, pack.price),
            items: [
              {
                productId: SOCKET_WRENCH_ID,
                quantity: pack.quantity,
                lineTotalUSD: priceUSD(market, pack.price),
              },
            ],
            customer: { name, phone, city, address: "" },
          }),
        });
        if (!res.ok) throw new Error("order_failed");
        markOrderSaved(orderId);
        trackPurchase(
          {
            value: priceUSD(market, pack.price),
            currency: "USD",
            content_ids: [SOCKET_WRENCH_ID],
            order_id: orderId,
          },
          { phone, city, country }
        );
      }
      setDone(true);
    } catch {
      setError(copy.error);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <p className="rounded-xl bg-white p-4 text-center font-semibold text-[var(--accent-dark)]">
        {copy.thanks(name, packLabel, formatMoney(pack.price, market, lang))}
        {DRY_RUN && (
          <span className="mt-1 block text-xs font-normal text-[var(--muted)]">
            {copy.testMode}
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
          {copy.choosePack}
        </legend>
        {packs.map((p, i) => {
          const selected = i === packIndex;
          const savings = packSavings(market, p);
          return (
            <label
              key={p.quantity}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border-2 bg-white px-4 py-3 ${
                selected ? "border-[var(--accent)]" : "border-transparent"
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
                    {copy.piece(p.quantity)}
                  </span>
                  {savings > 0 && (
                    <span className="block text-xs font-semibold text-[var(--accent-dark)]">
                      {copy.save(formatMoney(savings, market, lang))}
                    </span>
                  )}
                </span>
              </span>
              <span className="text-base font-bold text-[var(--fg)]">
                {formatMoney(p.price, market, lang)}
              </span>
            </label>
          );
        })}
      </fieldset>
      <input
        className={field}
        placeholder={copy.name}
        autoComplete="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className={field}
        placeholder={copy.phone}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <input
        className={field}
        placeholder={copy.city}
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
        {busy ? copy.sending : copy.submit(formatMoney(pack.price, market, lang))}
      </button>
    </form>
  );
}
