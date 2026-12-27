"use client";

import { useRef, useState, type FormEvent } from "react";
import { isValidCheckoutPhone } from "@/lib/checkout-phone";
import { getCountry } from "@/lib/countries";
import { getFbpFbc, markOrderSaved, trackInitiateCheckout, trackPurchase } from "@/lib/fb";
import {
  INSPECT_PEN_ID,
  OFFERS,
  fill,
  getCopy,
  money,
  quote,
  toUSD,
  type Market,
} from "./market";

type Field = "name" | "phone" | "city" | "address";
const FIELDS: { key: Field; type: string; mode?: "tel"; auto: string }[] = [
  { key: "name", type: "text", auto: "name" },
  { key: "phone", type: "tel", mode: "tel", auto: "tel" },
  { key: "city", type: "text", auto: "address-level2" },
  { key: "address", type: "text", auto: "street-address" },
];

/** Cash-on-delivery BuyBox. Orders go to /api/orders (saved, Meta CAPI, Google Sheets). */
export function OrderForm({ market }: { market: Market }) {
  const t = getCopy(market.lang);
  const [qty, setQty] = useState<number>(OFFERS[0].qty);
  const [values, setValues] = useState<Record<Field, string>>({ name: "", phone: "", city: "", address: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const started = useRef(false);

  const q = quote(qty, market);
  const fmt = (n: number) => money(n, market);
  const dial = getCountry(market.country).dial;

  function onStart() {
    if (started.current) return;
    started.current = true;
    trackInitiateCheckout({
      value: toUSD(q.total, market),
      currency: "USD",
      content_ids: [INSPECT_PEN_ID],
      num_items: qty,
    });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const hp = (e.currentTarget.elements.namedItem("website") as HTMLInputElement).value;
    if (hp) return; // honeypot
    const bad: Partial<Record<Field, boolean>> = {};
    (Object.keys(values) as Field[]).forEach((k) => {
      if (values[k].trim().length < 2) bad[k] = true;
    });
    if (!bad.phone && !isValidCheckoutPhone(values.phone, market.country)) bad.phone = true;
    setErrors(bad);
    if (Object.keys(bad).length) return;

    setBusy(true);
    setFailed(false);
    try {
      // One id shared by the browser Purchase (eventID) and the server CAPI (event_id): Meta dedupes.
      const orderId = `inspect-pen-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const { fbp, fbc } = getFbpFbc();
      const totalUSD = toUSD(q.total, market);
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: orderId,
          metaPixel: { fbp, fbc, eventSourceUrl: window.location.href },
          country: market.country,
          currency: market.currency,
          locale: market.lang,
          totalUSD,
          items: [{ productId: INSPECT_PEN_ID, quantity: qty, lineTotalUSD: totalUSD }],
          customer: {
            name: values.name.trim(),
            phone: values.phone.trim(),
            city: values.city.trim(),
            address: values.address.trim(),
          },
        }),
      });
      if (!res.ok) throw new Error("order_failed");
      markOrderSaved(orderId);
      trackPurchase(
        { value: totalUSD, currency: "USD", content_ids: [INSPECT_PEN_ID], order_id: orderId },
        { phone: values.phone, city: values.city, country: market.country }
      );
      setDone(values.name.trim());
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  if (done !== null) {
    return (
      <section id="order" className="mt-6 scroll-mt-20">
        <div className="rounded-3xl bg-white p-8 text-center shadow-xl">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-3xl text-white">
            ✓
          </div>
          <h2 className="text-2xl font-extrabold">{t.buy.successTitle}</h2>
          <p className="mt-2 text-slate-600">{fill(t.buy.successText, { name: done })}</p>
          <p className="mt-4 text-xl font-extrabold">{fmt(q.total)}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="mt-6 scroll-mt-20">
      <form
        onSubmit={onSubmit}
        onFocusCapture={onStart}
        noValidate
        className="rounded-3xl bg-white p-5 shadow-xl ring-1 ring-slate-100 sm:p-8"
      >
        <h2 className="text-center text-2xl font-extrabold">{t.buy.title}</h2>

        <div role="radiogroup" className="mt-5 grid gap-3">
          {OFFERS.map((o) => {
            const oq = quote(o.qty, market);
            const on = qty === o.qty;
            return (
              <button
                key={o.qty}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => {
                  onStart();
                  setQty(o.qty);
                }}
                className={`relative flex items-center justify-between rounded-2xl border-2 px-4 py-3 text-start transition ${
                  on ? "border-[var(--accent)] bg-[var(--accent)]/10" : "border-slate-200"
                }`}
              >
                {o.badge && (
                  <span className="absolute -top-2.5 end-3 rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-bold text-white">
                    {t.buy.badges[o.badge]}
                  </span>
                )}
                <span>
                  <b className="block">{t.buy.offers[o.qty]}</b>
                  {o.discountPct > 0 && <small className="font-semibold text-green-700">−{o.discountPct}%</small>}
                </span>
                <b className="text-lg">{fmt(oq.total)}</b>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-4">
          {FIELDS.map(({ key, type, mode, auto }) => (
            <label key={key} className="block text-start">
              <span className="mb-1 block text-sm font-semibold">{t.buy[key]}</span>
              <div className={key === "phone" ? "flex" : undefined}>
                {key === "phone" && (
                  <span className="inline-flex items-center rounded-s-xl border border-e-0 border-slate-300 bg-slate-50 px-3 text-base font-semibold text-slate-700">
                    {dial}
                  </span>
                )}
                <input
                  type={type}
                  inputMode={mode}
                  autoComplete={auto}
                  value={values[key]}
                  maxLength={key === "address" ? 200 : 80}
                  onChange={(e) => {
                    setValues({ ...values, [key]: e.target.value });
                    setErrors({ ...errors, [key]: false });
                  }}
                  className={`w-full ${key === "phone" ? "rounded-e-xl" : "rounded-xl"} border px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                    errors[key] ? "border-red-500" : "border-slate-300"
                  }`}
                />
              </div>
              {errors[key] && <em className="mt-1 block text-sm not-italic text-red-600">{t.buy.required}</em>}
            </label>
          ))}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        </div>

        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm">
          <h3 className="mb-2 font-bold">{t.buy.summary}</h3>
          <Row a={t.buy.offers[qty]} b={fmt(q.subtotal)} />
          {q.discount > 0 && <Row a={`${t.buy.discount} (−${q.discountPct}%)`} b={`−${fmt(q.discount)}`} green />}
          <Row a={t.buy.shipping} b={t.buy.free} green />
          <div className="mt-2 flex items-center justify-between border-t border-dashed border-slate-300 pt-3">
            <span className="font-bold">{t.buy.total}</span>
            <b className="text-2xl">{fmt(q.total)}</b>
          </div>
        </div>

        {failed && (
          <p role="alert" className="mt-4 text-center text-sm font-semibold text-red-600">
            {t.buy.error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="mt-5 w-full rounded-2xl bg-[var(--accent)] px-6 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-[var(--accent-dark)] active:scale-[.98] disabled:opacity-60"
        >
          {busy ? t.buy.sending : t.buy.submit}
        </button>
        <p className="mt-3 text-center text-sm text-slate-500">{t.buy.cod}</p>
      </form>
    </section>
  );
}

function Row({ a, b, green }: { a: string; b: string; green?: boolean }) {
  return (
    <div className="flex justify-between py-0.5">
      <span>{a}</span>
      <span className={green ? "font-semibold text-green-700" : ""}>{b}</span>
    </div>
  );
}
