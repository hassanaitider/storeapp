"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  Tags,
  Package,
  ClipboardList,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Coins,
  RotateCcw,
  Gift,
  Globe,
  BarChart3,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useT } from "@/hooks/useT";
import {
  CURRENCIES,
  formatLocalAmount,
  formatPrice,
} from "@/lib/currency";
import {
  STORE_MARKETS,
  currencyForCountry,
  getCountry,
  isSpanishMarket,
  isStoreMarket,
  isValidCountry,
} from "@/lib/countries";
import { getProductLocalPrice, isProductAvailableIn, resolveProductMarket } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { CountryCode, Order, ProductQtyOffer } from "@/lib/types";
import {
  ProductQtyOffersEditor,
  qtyOfferSummary,
} from "@/components/admin/ProductQtyOffersEditor";
import { withLatamThreeQtyOffers, isCodQtyUpsellEnabled } from "@/lib/qty-upsell";

/** Display-only: join already-saved address fields. Does not change checkout. */
function formatOrderCustomerAddress(customer: Order["customer"]): string {
  return [
    customer.address,
    customer.city,
    customer.neighborhood,
    customer.district,
    customer.state,
    customer.postalCode,
  ]
    .map((part) => (part ?? "").trim())
    .filter(Boolean)
    .filter((part, index, all) => all.indexOf(part) === index)
    .join(" · ");
}

type Tab =
  | "overview"
  | "categories"
  | "products"
  | "orders"
  | "product-stats"
  | "currencies"
  | "upsell"
  | "markets";

const TABS: Tab[] = [
  "overview",
  "markets",
  "categories",
  "products",
  "upsell",
  "currencies",
  "orders",
  "product-stats",
];

function parseTab(raw: string | null): Tab {
  if (raw && (TABS as string[]).includes(raw)) return raw as Tab;
  return "overview";
}

/** Native <a> — works even if React click handlers are dead. */
function A({
  href,
  className,
  children,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  );
}

function AdminDashboard() {
  const t = useT();
  const searchParams = useSearchParams();
  const tab = parseTab(searchParams.get("tab"));

  const {
    locale,
    setCountry,
    categories,
    products,
    orders,
    deleteOrder,
    currencyRates,
    setCurrencyRates,
    resetCurrencyRates,
    deleteCategory,
    deleteProduct,
    updateProduct,
    resetStore,
    persistCatalog,
    setAllQtyUpsellEnabled,
  } = useStore();

  const [flash, setFlash] = useState("");
  const [productAnalytics, setProductAnalytics] = useState<{
    views: Record<string, number>;
    orders: Record<string, number>;
  } | null>(null);
  const [productAnalyticsLoading, setProductAnalyticsLoading] = useState(false);
  const [productAnalyticsError, setProductAnalyticsError] = useState(false);
  const [rateDraft, setRateDraft] = useState<Record<string, string>>({});
  const [qtyOffersDraft, setQtyOffersDraft] = useState<
    Record<string, ProductQtyOffer[]>
  >({});
  const [upsellFocus, setUpsellFocus] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    // Kill any leftover full-screen blockers from older builds
    document.querySelectorAll("[data-admin-overlay]").forEach((n) => n.remove());
  }, []);

  useEffect(() => {
    if (searchParams.get("saved") === "1") {
      setFlash(locale === "ar" ? "تم الحفظ بنجاح ✓" : "Saved successfully ✓");
      const url = new URL(window.location.href);
      url.searchParams.delete("saved");
      window.history.replaceState({}, "", url.pathname + url.search);
      const id = window.setTimeout(() => setFlash(""), 3000);
      return () => window.clearTimeout(id);
    }
  }, [searchParams, locale]);

  useEffect(() => {
    const onLocalFail = () => {
      setFlash(
        locale === "ar"
          ? "تعذّر الحفظ محلياً — أفرغ مساحة المتصفح وحاول مجدداً"
          : "Local save failed — free browser storage and retry"
      );
      window.setTimeout(() => setFlash(""), 5000);
    };
    const onServerFail = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail === "unauthorized") {
        setFlash(
          locale === "ar"
            ? "لم يُحفظ على السيرفر — سجّل دخول لوحة التحكم أولاً"
            : "Server save skipped — log in to admin first"
        );
      } else if (detail === "missing_blob_token") {
        setFlash(
          locale === "ar"
            ? "أضف BLOB_READ_WRITE_TOKEN في Vercel باش الحفظ يبقى دائم"
            : "Add BLOB_READ_WRITE_TOKEN on Vercel for durable saves"
        );
      } else {
        setFlash(
          locale === "ar"
            ? "تعذّر الحفظ على السيرفر — أعد المحاولة"
            : "Server save failed — retry"
        );
      }
      window.setTimeout(() => setFlash(""), 6000);
    };
    window.addEventListener("smart-shop-save-error", onLocalFail);
    window.addEventListener("smart-shop-server-save-error", onServerFail);
    return () => {
      window.removeEventListener("smart-shop-save-error", onLocalFail);
      window.removeEventListener("smart-shop-server-save-error", onServerFail);
    };
  }, [locale]);

  useEffect(() => {
    const draft: Record<string, string> = {};
    for (const c of CURRENCIES) {
      draft[c.code] = String(currencyRates?.[c.code] ?? c.rate);
    }
    setRateDraft(draft);
  }, [currencyRates]);

  useEffect(() => {
    const draft: Record<string, ProductQtyOffer[]> = {};
    for (const p of products) {
      draft[p.id] = [...(p.qtyOffers ?? [])];
    }
    setQtyOffersDraft(draft);
  }, [products]);

  useEffect(() => {
    const focus = searchParams.get("focus");
    if (focus && tab === "upsell") {
      setUpsellFocus(focus);
      window.setTimeout(() => {
        document
          .getElementById(`upsell-${focus}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    }
  }, [searchParams, tab]);

  const [serverOrders, setServerOrders] = useState<Order[]>([]);
  useEffect(() => {
    if (tab !== "orders" && tab !== "overview") return;
    let cancelled = false;
    fetch("/api/orders", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { orders?: Order[] } | null) => {
        if (!cancelled && Array.isArray(data?.orders)) setServerOrders(data.orders);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [tab]);

  useEffect(() => {
    if (tab !== "product-stats") return;
    let cancelled = false;
    setProductAnalyticsLoading(true);
    setProductAnalyticsError(false);
    fetch("/api/product-analytics", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(`Analytics request failed: ${res.status}`);
        return res.json();
      })
      .then((data: {
        ok?: boolean;
        views?: Record<string, number>;
        orders?: Record<string, number>;
      }) => {
        if (!data.ok || !data.views || !data.orders) {
          throw new Error("Invalid product analytics response");
        }
        if (!cancelled) setProductAnalytics({ views: data.views, orders: data.orders });
      })
      .catch((err) => {
        console.error("product analytics load failed", err);
        if (!cancelled) setProductAnalyticsError(true);
      })
      .finally(() => {
        if (!cancelled) setProductAnalyticsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [tab]);

  const [deletingOrderId, setDeletingOrderId] = useState<string | null>(null);
  const removeOrder = async (order: Order) => {
    const ask =
      locale === "ar"
        ? `حذف طلب ${order.customer.name}؟ (يمكنك استرجاعه من سلة المحذوفات)`
        : locale === "es"
          ? `¿Eliminar el pedido de ${order.customer.name}? (podrás restaurarlo desde la papelera)`
          : `Delete the order from ${order.customer.name}? (you can restore it from the trash)`;
    if (!window.confirm(ask)) return;
    setDeletingOrderId(order.id);
    try {
      const res = await fetch(`/api/orders?id=${encodeURIComponent(order.id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(String(res.status));
      setServerOrders((list) => list.filter((o) => o.id !== order.id));
      deleteOrder(order.id);
    } catch {
      window.alert(locale === "ar" ? "تعذر الحذف، حاول مرة أخرى" : "Could not delete, try again");
    } finally {
      setDeletingOrderId(null);
    }
  };

  const [showTrash, setShowTrash] = useState(false);
  const [trashOrders, setTrashOrders] = useState<Order[] | null>(null);
  const [restoringOrderId, setRestoringOrderId] = useState<string | null>(null);
  useEffect(() => {
    if (!showTrash) return;
    let cancelled = false;
    setTrashOrders(null);
    fetch("/api/orders?trash=1", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { orders?: Order[] } | null) => {
        if (!cancelled) setTrashOrders(Array.isArray(data?.orders) ? data.orders : []);
      })
      .catch(() => {
        if (!cancelled) setTrashOrders([]);
      });
    return () => {
      cancelled = true;
    };
  }, [showTrash]);

  const restoreOrder = async (order: Order) => {
    setRestoringOrderId(order.id);
    try {
      const res = await fetch(`/api/orders?id=${encodeURIComponent(order.id)}`, {
        method: "PATCH",
      });
      const data = (await res.json().catch(() => null)) as { order?: Order } | null;
      if (!res.ok || !data?.order) throw new Error(String(res.status));
      const restored = data.order;
      setTrashOrders((list) => (list ?? []).filter((o) => o.id !== order.id));
      setServerOrders((list) => [restored, ...list.filter((o) => o.id !== restored.id)]);
    } catch {
      window.alert(
        locale === "ar" ? "تعذر الاسترجاع، حاول مرة أخرى" : "Could not restore, try again"
      );
    } finally {
      setRestoringOrderId(null);
    }
  };

  const allOrders = useMemo(() => {
    const byId = new Map<string, Order>();
    for (const order of [...serverOrders, ...orders]) {
      if (!byId.has(order.id)) byId.set(order.id, order);
    }
    return [...byId.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [serverOrders, orders]);

  const pending = useMemo(
    () => allOrders.filter((o) => o.status === "pending").length,
    [allOrders]
  );

  const ordersByCountry = useMemo(() => {
    const groups = new Map<string, Order[]>(
      STORE_MARKETS.map((market) => [market.code, []])
    );
    for (const order of allOrders) {
      const code = (order.country ?? "").trim().toUpperCase() || "—";
      const list = groups.get(code);
      if (list) list.push(order);
      else groups.set(code, [order]);
    }
    return [...groups.entries()]
      .map(([code, list]) => ({ code, orders: list }))
      .sort((a, b) => b.orders.length - a.orders.length || a.code.localeCompare(b.code));
  }, [allOrders]);

  const anyQtyUpsell = useMemo(
    () => products.some((p) => isCodQtyUpsellEnabled(p)),
    [products]
  );

  /** One product appears in exactly one country section (no cross-market mix). */
  const productsByMarket = useMemo(() => {
    const buckets = new Map<string, typeof products>();
    for (const m of STORE_MARKETS) buckets.set(m.code, []);
    buckets.set("other", []);

    for (const p of products) {
      const listed = (p.availableIn ?? []).filter((c) => isStoreMarket(c));
      const cat = categories.find((c) => c.id === p.categoryId);
      const catMarket =
        cat?.country && isStoreMarket(cat.country) ? cat.country : null;
      const key =
        listed.length === 1
          ? listed[0]
          : catMarket ?? resolveProductMarket(p, categories) ?? "other";
      (buckets.get(key) ?? buckets.get("other")!).push(p);
    }

    return [
      ...STORE_MARKETS.map((m) => ({
        code: m.code as CountryCode | "other",
        items: buckets.get(m.code) ?? [],
      })),
      { code: "other" as const, items: buckets.get("other") ?? [] },
    ].filter((g) => g.items.length > 0);
  }, [products, categories]);

  const nav: { id: Tab; label: string; icon: typeof Tags }[] = [
    { id: "overview", label: t.admin.dashboard, icon: LayoutDashboard },
    {
      id: "product-stats",
      label: locale === "ar" ? "إحصائيات المنتجات" : locale === "es" ? "Estadísticas" : "Product stats",
      icon: BarChart3,
    },
    { id: "markets", label: t.admin.markets, icon: Globe },
    { id: "categories", label: t.admin.categories, icon: Tags },
    { id: "products", label: t.admin.products, icon: Package },
    { id: "upsell", label: t.admin.upsell, icon: Gift },
    { id: "currencies", label: t.admin.currencies, icon: Coins },
    { id: "orders", label: t.admin.orders, icon: ClipboardList },
  ];

  function onToggleColor(productId: string, enabled: boolean) {
    const ok = updateProduct(productId, { customColorEnabled: enabled });
    if (!ok) {
      window.alert(locale === "ar" ? "تعذّر الحفظ" : "Could not save");
      return;
    }
    void persistCatalog();
    setFlash(enabled ? t.admin.colorEnabledFlash : t.admin.colorDisabledFlash);
    window.setTimeout(() => setFlash(""), 2500);
  }

  function openProductInMarket(productId: string) {
    const p = products.find((x) => x.id === productId);
    if (!p) return;
    const cat = categories.find((c) => c.id === p.categoryId);
    const market = (cat?.country || p.availableIn?.[0]) as CountryCode | undefined;
    if (market) setCountry(market, true);
    window.location.href = `/product/${encodeURIComponent(p.slug)}`;
  }

  async function onToggleUpsell(productId: string, enabled: boolean) {
    const p = products.find((x) => x.id === productId);
    const ok = updateProduct(productId, {
      qtyUpsellLocked: true,
      qtyUpsellEnabled: enabled,
      ...(enabled ? { qtyOffers: withLatamThreeQtyOffers(p?.qtyOffers) } : {}),
    });
    if (!ok) {
      window.alert(locale === "ar" ? "تعذّر الحفظ" : "Could not save");
      return;
    }
    const saved = await persistCatalog();
    if (!saved.ok) {
      window.alert(
        locale === "ar" ? "تعذّر حفظ الأبسل على السيرفر" : "Could not save upsell"
      );
      return;
    }
    setFlash(enabled ? t.admin.upsellEnabledFlash : t.admin.upsellDisabledFlash);
    window.setTimeout(() => setFlash(""), 2500);
  }

  function onSaveUpsell(productId: string) {
    const offers = qtyOffersDraft[productId] ?? [];
    const ok = updateProduct(productId, {
      qtyOffers: offers.length ? offers : undefined,
    });
    if (!ok) {
      window.alert(
        locale === "ar" ? "تعذّر الحفظ" : "Could not save"
      );
      return;
    }
    void persistCatalog();
    setFlash(locale === "ar" ? "تم حفظ Upsell ✓" : "Upsell saved ✓");
    window.setTimeout(() => setFlash(""), 2500);
  }

  function onDeleteCategory(id: string, name: string) {
    const ok = window.confirm(
      locale === "ar" ? `حذف التصنيف «${name}»؟` : `Delete category “${name}”?`
    );
    if (!ok) return;
    deleteCategory(id);
    setFlash(locale === "ar" ? "تم الحذف ✓" : "Deleted ✓");
    window.setTimeout(() => setFlash(""), 2500);
  }

  function onDeleteProduct(id: string, name: string) {
    const ok = window.confirm(
      locale === "ar" ? `حذف المنتج «${name}»؟` : `Delete product “${name}”?`
    );
    if (!ok) return;
    deleteProduct(id);
    setFlash(locale === "ar" ? "تم الحذف ✓" : "Deleted ✓");
    window.setTimeout(() => setFlash(""), 2500);
  }

  function onReset() {
    const ok = window.confirm(
      locale === "ar"
        ? "إعادة ضبط المتجر؟ ستُحذف تعديلاتك المحلية وتُعاد البيانات الأصلية."
        : "Reset store? Your local edits will be cleared."
    );
    if (!ok) return;
    resetStore();
    window.location.assign("/admin?tab=categories&saved=1");
  }

  return (
    <div
      className="relative z-0 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      style={{ pointerEvents: "auto" }}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold text-ink-900">
            {t.admin.title}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {locale === "ar"
              ? "التبويبات والتعديل روابط مباشرة — إن لم يعمل شيء، حدّث الصفحة بقوة (Ctrl+Shift+R)."
              : "Tabs and Edit are real links. If nothing works, hard-refresh (Ctrl+Shift+R)."}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-xl border border-sand-300 px-3 py-2 text-sm font-medium hover:bg-sand-50"
            style={{ pointerEvents: "auto" }}
          >
            <RotateCcw className="h-4 w-4" />
            {locale === "ar" ? "إعادة ضبط" : "Reset"}
          </button>
          <button
            type="button"
            onClick={async () => {
              await fetch("/api/admin/logout", { method: "POST" });
              window.location.assign("/admin/login");
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-brand-600 bg-white px-3 py-2 text-sm font-semibold text-brand-800 hover:bg-brand-50"
          >
            {t.admin.logout}
          </button>
          <A
            href="/"
            className="self-center text-sm font-medium text-brand-700 hover:underline"
          >
            ← {t.nav.home}
          </A>
        </div>
      </div>

      {flash ? (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {flash}
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <aside
          className="relative z-30 flex shrink-0 gap-2 overflow-x-auto lg:sticky lg:top-28 lg:w-56 lg:flex-col lg:self-start"
          style={{ pointerEvents: "auto" }}
        >
          {nav.map((item) => (
            <A
              key={item.id}
              href={`/admin?tab=${item.id}`}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition whitespace-nowrap",
                tab === item.id
                  ? "bg-brand-700 text-white"
                  : "border border-sand-200 bg-white text-ink-800 hover:border-brand-400"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </A>
          ))}
        </aside>

        <div
          className="relative z-20 min-w-0 flex-1"
          style={{ pointerEvents: "auto" }}
        >
          {tab === "overview" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: t.admin.stats.products, value: products.length },
                { label: t.admin.stats.categories, value: categories.length },
                { label: t.admin.stats.orders, value: allOrders.length },
                { label: t.admin.stats.pending, value: pending },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-sand-200 bg-white p-6"
                >
                  <p className="text-sm text-[var(--muted)]">{s.label}</p>
                  <p className="mt-2 font-display text-4xl font-semibold text-brand-800">
                    {s.value}
                  </p>
                </div>
              ))}
              <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap gap-3">
                <A
                  href="/admin?tab=product-stats"
                  className="rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white"
                >
                  {locale === "ar" ? "إحصائيات المنتجات" : locale === "es" ? "Estadísticas de productos" : "Product stats"}
                </A>
                <A
                  href="/admin?tab=markets"
                  className="rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white"
                >
                  {t.admin.markets}
                </A>
                <A
                  href="/admin?tab=categories"
                  className="rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white"
                >
                  {t.admin.categories}
                </A>
                <A
                  href="/admin?tab=products"
                  className="rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white"
                >
                  {t.admin.products}
                </A>
                <A
                  href="/admin?tab=upsell"
                  className="rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white"
                >
                  {t.admin.upsell}
                </A>
                <A
                  href="/admin?tab=orders"
                  className="rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white"
                >
                  {t.admin.orders}
                </A>
              </div>

              <div className="sm:col-span-2 lg:col-span-4 rounded-2xl border border-sand-200 bg-white p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100">
                      <Gift className="h-5 w-5 text-brand-700" />
                    </div>
                    <div>
                      <p className="font-semibold text-ink-900">
                        {t.admin.upsell}
                      </p>
                      <p className="text-sm text-[var(--muted)]">
                        {t.admin.upsellToggleHint}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={anyQtyUpsell}
                      aria-label={
                        anyQtyUpsell
                          ? t.admin.upsellActive
                          : t.admin.upsellInactive
                      }
                      onClick={() => {
                        const next = !anyQtyUpsell;
                        setAllQtyUpsellEnabled(next);
                        void persistCatalog();
                        setFlash(
                          next
                            ? t.admin.upsellEnabledFlash
                            : t.admin.upsellDisabledFlash
                        );
                        window.setTimeout(() => setFlash(""), 2500);
                      }}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full px-2 py-1.5 transition",
                        anyQtyUpsell
                          ? "bg-brand-50 text-brand-800"
                          : "bg-sand-100 text-ink-700"
                      )}
                    >
                      <span
                        className={cn(
                          "relative h-6 w-11 rounded-full transition",
                          anyQtyUpsell ? "bg-brand-700" : "bg-sand-300"
                        )}
                      >
                        <span
                          className={cn(
                            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition",
                            anyQtyUpsell ? "start-5" : "start-0.5"
                          )}
                        />
                      </span>
                      <span className="text-sm font-semibold pe-1">
                        {anyQtyUpsell
                          ? t.admin.upsellActive
                          : t.admin.upsellInactive}
                      </span>
                    </button>
                    <A
                      href="/admin?tab=upsell"
                      className="rounded-xl border border-sand-300 px-4 py-2.5 text-sm font-bold hover:border-brand-400"
                    >
                      {t.admin.upsellManage}
                    </A>
                  </div>
                </div>
                <p className="mt-3 text-xs text-[var(--muted)]">
                  {t.admin.upsellSouthAmericaHint}
                </p>
              </div>
            </div>
          )}

          {tab === "product-stats" && (
            <section className="rounded-2xl border border-sand-200 bg-white p-5 sm:p-6">
              <div className="mb-5">
                <h2 className="text-xl font-bold text-ink-900">
                  {locale === "ar" ? "إحصائيات كل منتج" : locale === "es" ? "Estadísticas por producto" : "Product performance"}
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {locale === "ar"
                    ? "الزيارات الفريدة في كل جلسة، والطلبات اللي تسجلات بنجاح."
                    : locale === "es"
                      ? "Visitas únicas por sesión y pedidos guardados correctamente."
                      : "Unique visits per session and successfully saved orders."}
                </p>
              </div>
              {productAnalyticsLoading ? (
                <p className="py-10 text-center text-sm text-[var(--muted)]">
                  {locale === "ar" ? "جاري تحميل الإحصائيات..." : locale === "es" ? "Cargando estadísticas..." : "Loading statistics..."}
                </p>
              ) : productAnalyticsError ? (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                  {locale === "ar" ? "تعذر تحميل الإحصائيات. عاود المحاولة." : locale === "es" ? "No se pudieron cargar las estadísticas." : "Could not load product statistics. Please try again."}
                </p>
              ) : !productAnalytics ? (
                <p className="py-10 text-center text-sm text-[var(--muted)]">
                  {locale === "ar" ? "ما كايناش إحصائيات متاحة." : locale === "es" ? "No hay estadísticas disponibles." : "No statistics available."}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-start text-sm">
                    <thead>
                      <tr className="border-b border-sand-200 text-[var(--muted)]">
                        <th className="px-3 py-3 font-semibold">{t.admin.products}</th>
                        <th className="px-3 py-3 text-end font-semibold">{locale === "ar" ? "الزيارات" : locale === "es" ? "Visitas" : "Visits"}</th>
                        <th className="px-3 py-3 text-end font-semibold">{t.admin.orders}</th>
                        <th className="px-3 py-3 text-end font-semibold">{locale === "ar" ? "نسبة الطلبات" : locale === "es" ? "Conversión" : "Conversion"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...products]
                        .sort((a, b) =>
                          (productAnalytics.views[b.id] ?? 0) - (productAnalytics.views[a.id] ?? 0) ||
                          a.nameEn.localeCompare(b.nameEn)
                        )
                        .map((product) => {
                          const views = productAnalytics.views[product.id] ?? 0;
                          const orderCount = productAnalytics.orders[product.id] ?? 0;
                          const conversion = views ? (orderCount / views) * 100 : 0;
                          const name =
                            locale === "ar"
                              ? product.nameAr
                              : locale === "es"
                                ? product.nameEs || product.nameEn
                                : product.nameEn;
                          return (
                            <tr key={product.id} className="border-b border-sand-100 last:border-0">
                              <td className="px-3 py-3 font-medium text-ink-900">{name}</td>
                              <td className="px-3 py-3 text-end tabular-nums">{views}</td>
                              <td className="px-3 py-3 text-end tabular-nums">{orderCount}</td>
                              <td className="px-3 py-3 text-end tabular-nums">{conversion.toFixed(1)}%</td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {tab === "markets" && (
            <div>
              <h2 className="mb-2 text-xl font-semibold">{t.admin.markets}</h2>
              <p className="mb-6 text-sm text-[var(--muted)]">
                {t.admin.marketsHint}
              </p>
              <div className="space-y-3">
                {STORE_MARKETS.map((m) => {
                  const cur = currencyForCountry(m.code);
                  const cat = categories.find((c) => c.country === m.code);
                  const count = products.filter((p) =>
                    isProductAvailableIn(p, m.code, categories)
                  ).length;
                  return (
                    <div
                      key={m.code}
                      className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-sand-200 bg-white p-4 sm:p-5"
                    >
                      <div className="flex min-w-[11rem] items-center gap-3">
                        <span className="text-2xl">{m.flag}</span>
                        <div>
                          <p className="font-semibold text-ink-900">
                            {locale === "ar" ? m.nameAr : m.nameEn}
                          </p>
                          <p className="text-xs text-[var(--muted)]">
                            {m.code} · {m.dial}
                          </p>
                        </div>
                      </div>

                      <div className="min-w-[10rem]">
                        <p className="text-xs text-[var(--muted)]">
                          {t.common.currency}
                        </p>
                        <p className="font-semibold">{cur}</p>
                        <p className="text-xs text-[var(--muted)]">
                          $1 = {currencyRates[cur]} {cur}
                        </p>
                      </div>

                      <div className="min-w-[7rem]">
                        <p className="text-xs text-[var(--muted)]">
                          {t.admin.marketProducts}
                        </p>
                        <p className="font-semibold">{count}</p>
                      </div>

                      <div className="ms-auto flex flex-wrap gap-2">
                        {cat ? (
                          <A
                            href={`/admin/category/${cat.id}`}
                            className="inline-flex items-center gap-2 rounded-xl border border-sand-300 px-3 py-2 text-sm font-semibold hover:border-brand-400"
                          >
                            <Pencil className="h-4 w-4" />
                            {t.admin.marketOpenCategory}
                          </A>
                        ) : (
                          <A
                            href="/admin/category/new"
                            className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-600"
                          >
                            <Plus className="h-4 w-4" />
                            {t.admin.marketMissingCategory}
                          </A>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === "categories" && (
            <div>
              <div className="mb-6 flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">{t.admin.categories}</h2>
                <A
                  href="/admin/category/new"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
                >
                  <Plus className="h-4 w-4" />
                  {t.admin.addCategory}
                </A>
              </div>

              {categories.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-sand-300 bg-sand-50 p-10 text-center text-[var(--muted)]">
                  {t.admin.emptyCategories}
                </p>
              ) : (
                <div className="space-y-3">
                  {categories.map((c) => {
                    const info = STORE_MARKETS.find((x) => x.code === c.country);
                    return (
                      <div
                        key={c.id}
                        className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm"
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="min-w-0">
                            <p className="text-lg font-semibold text-ink-900">
                              {locale === "ar" ? c.nameAr : c.nameEn}
                            </p>
                            <p className="mt-1 text-sm text-[var(--muted)]">
                              {info
                                ? `${info.flag} ${locale === "ar" ? info.nameAr : info.nameEn} · ${info.currency}`
                                : c.slug}
                            </p>
                          </div>
                          <div className="flex w-full gap-2 sm:w-auto">
                            <A
                              href={`/admin/category/${encodeURIComponent(c.id)}`}
                              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-bold text-white hover:bg-brand-600 sm:flex-none"
                            >
                              <Pencil className="h-4 w-4" />
                              {t.admin.edit}
                            </A>
                            <button
                              type="button"
                              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-700 hover:bg-red-100 sm:flex-none"
                              style={{ pointerEvents: "auto" }}
                              onClick={() =>
                                onDeleteCategory(
                                  c.id,
                                  locale === "ar" ? c.nameAr : c.nameEn
                                )
                              }
                            >
                              <Trash2 className="h-4 w-4" />
                              {t.admin.delete}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === "products" && (
            <div>
              <div className="mb-6 flex items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">{t.admin.products}</h2>
                <A
                  href="/admin/product/new"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
                >
                  <Plus className="h-4 w-4" />
                  {t.admin.addProduct}
                </A>
              </div>

              {products.length === 0 ? (
                <p className="text-center text-[var(--muted)]">
                  {t.admin.emptyProducts}
                </p>
              ) : (
                <div className="space-y-10">
                  {productsByMarket.map((group) => {
                    const info =
                      group.code === "other" ? null : getCountry(group.code);
                    const heading = info
                      ? `${info.flag} ${
                          locale === "ar"
                            ? info.nameAr
                            : locale === "es"
                              ? (info.nameEs ?? info.nameEn)
                              : info.nameEn
                        }`
                      : locale === "ar"
                        ? "أسواق أخرى"
                        : locale === "es"
                          ? "Otros mercados"
                          : "Other markets";
                    return (
                      <section key={group.code} className="space-y-3">
                        <div className="flex items-center gap-2 border-b border-sand-200 pb-2">
                          <h3 className="text-lg font-semibold text-ink-900">
                            {heading}
                          </h3>
                          <span className="rounded-full bg-sand-100 px-2.5 py-0.5 text-xs font-semibold text-ink-700">
                            {group.items.length}
                          </span>
                        </div>
                        {group.items.map((p) => {
                    const market: CountryCode =
                      group.code === "other"
                        ? resolveProductMarket(p, categories) ??
                          ((categories.find((c) => c.id === p.categoryId)
                            ?.country ?? "US") as CountryCode)
                        : group.code;
                    const cur = currencyForCountry(market);
                    const local = getProductLocalPrice(p, market);
                    const cat = categories.find((c) => c.id === p.categoryId);
                    const colorOn = Boolean(p.customColorEnabled);
                    const upsellOn = isCodQtyUpsellEnabled(p, market);
                    const latamMarket = isSpanishMarket(market);
                    const name =
                      locale === "ar"
                        ? p.nameAr
                        : locale === "es"
                          ? (p.nameEs ?? p.nameEn)
                          : p.nameEn;
                    return (
                      <div
                        key={`${group.code}-${p.id}`}
                        className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm"
                      >
                        <div className="flex flex-col gap-4">
                          <div className="min-w-0">
                            <p className="text-lg font-semibold text-ink-900">
                              {name}
                            </p>
                            <p className="mt-1 text-sm text-[var(--muted)]">
                              {formatLocalAmount(local, cur, locale)} · {cur}
                              {` · ${market}`}
                              {cat
                                ? ` · ${locale === "ar" ? cat.nameAr : cat.nameEn}`
                                : ""}
                            </p>
                          </div>
                          <div
                            className="relative z-20 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
                            style={{ pointerEvents: "auto" }}
                          >
                            <A
                              href={`/product/${encodeURIComponent(p.id)}?country=${encodeURIComponent(market)}`}
                              className="inline-flex items-center justify-center gap-1 rounded-xl border border-sand-300 px-3 py-3 text-sm font-semibold hover:bg-sand-50"
                              style={{ pointerEvents: "auto" }}
                            >
                              <ExternalLink className="h-4 w-4" />
                              {locale === "ar" ? "عرض" : "View"}
                            </A>
                            <A
                              href={`/admin/product/${encodeURIComponent(p.id)}`}
                              className="inline-flex items-center justify-center gap-1 rounded-xl bg-brand-700 px-3 py-3 text-sm font-bold text-white hover:bg-brand-600"
                            >
                              <Pencil className="h-4 w-4" />
                              {t.admin.edit}
                            </A>
                            {latamMarket ? (
                            <>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={colorOn}
                              title={
                                colorOn
                                  ? t.admin.colorVisible
                                  : t.admin.colorHidden
                              }
                              onClick={() => onToggleColor(p.id, !colorOn)}
                              className={cn(
                                "relative z-10 inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-bold transition",
                                colorOn
                                  ? "border-brand-600 bg-brand-700 text-white"
                                  : "border-sand-300 bg-white text-ink-800 hover:bg-sand-50"
                              )}
                              style={{ pointerEvents: "auto" }}
                            >
                              <span
                                className={cn(
                                  "relative h-5 w-9 shrink-0 rounded-full transition",
                                  colorOn ? "bg-white/40" : "bg-sand-300"
                                )}
                              >
                                <span
                                  className={cn(
                                    "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition",
                                    colorOn ? "start-4" : "start-0.5"
                                  )}
                                />
                              </span>
                              {t.admin.colorManage}
                            </button>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={upsellOn}
                              title={
                                upsellOn
                                  ? t.admin.upsellActive
                                  : t.admin.upsellInactive
                              }
                              onClick={() => onToggleUpsell(p.id, !upsellOn)}
                              className={cn(
                                "relative z-10 inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-bold transition",
                                upsellOn
                                  ? "border-brand-600 bg-brand-700 text-white"
                                  : "border-sand-300 bg-white text-ink-800 hover:bg-sand-50"
                              )}
                              style={{ pointerEvents: "auto" }}
                            >
                              <span
                                className={cn(
                                  "relative h-5 w-9 shrink-0 rounded-full transition",
                                  upsellOn ? "bg-white/40" : "bg-sand-300"
                                )}
                              >
                                <span
                                  className={cn(
                                    "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition",
                                    upsellOn ? "start-4" : "start-0.5"
                                  )}
                                />
                              </span>
                              {t.admin.upsellManage}
                            </button>
                            </>
                            ) : null}
                            <button
                              type="button"
                              className="inline-flex items-center justify-center gap-1 rounded-xl border-2 border-red-300 bg-red-50 px-3 py-3 text-sm font-bold text-red-700 hover:bg-red-100"
                              style={{ pointerEvents: "auto" }}
                              onClick={() =>
                                onDeleteProduct(
                                  p.id,
                                  locale === "ar" ? p.nameAr : p.nameEn
                                )
                              }
                            >
                              <Trash2 className="h-4 w-4" />
                              {t.admin.delete}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                        })}
                      </section>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === "upsell" && (
            <div>
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100">
                    <Gift className="h-5 w-5 text-brand-700" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">{t.admin.upsell}</h2>
                    <p className="text-sm text-[var(--muted)]">{t.admin.upsellHint}</p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={anyQtyUpsell}
                  aria-label={
                    anyQtyUpsell ? t.admin.upsellActive : t.admin.upsellInactive
                  }
                  onClick={() => {
                    const next = !anyQtyUpsell;
                    setAllQtyUpsellEnabled(next);
                    void persistCatalog();
                    setFlash(
                      next ? t.admin.upsellEnabledFlash : t.admin.upsellDisabledFlash
                    );
                    window.setTimeout(() => setFlash(""), 2500);
                  }}
                  className={cn(
                    "inline-flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-bold transition",
                    anyQtyUpsell
                      ? "border-brand-600 bg-brand-50 text-brand-900"
                      : "border-sand-300 bg-white text-ink-800"
                  )}
                >
                  <span
                    className={cn(
                      "relative h-7 w-12 rounded-full transition",
                      anyQtyUpsell ? "bg-brand-700" : "bg-sand-300"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition",
                        anyQtyUpsell ? "start-5" : "start-0.5"
                      )}
                    />
                  </span>
                  {anyQtyUpsell ? t.admin.upsellActive : t.admin.upsellInactive}
                </button>
              </div>
              <p className="mb-6 rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 text-sm text-[var(--muted)]">
                {t.admin.upsellToggleHint}
              </p>

              {products.length === 0 ? (
                <p className="text-center text-[var(--muted)]">
                  {t.admin.emptyProducts}
                </p>
              ) : (
                <div className="space-y-4">
                  {products.map((p) => {
                    const summary = qtyOfferSummary(p, locale);
                    const draft = qtyOffersDraft[p.id] ?? p.qtyOffers ?? [];
                    const dirty =
                      JSON.stringify(draft) !==
                      JSON.stringify(p.qtyOffers ?? []);
                    return (
                      <div
                        key={p.id}
                        id={`upsell-${p.id}`}
                        className={cn(
                          "rounded-2xl border bg-white p-4 shadow-sm sm:p-5",
                          upsellFocus === p.id
                            ? "border-brand-500 ring-2 ring-brand-500/20"
                            : "border-sand-200"
                        )}
                      >
                        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-lg font-semibold text-ink-900">
                              {locale === "ar" ? p.nameAr : p.nameEn}
                            </p>
                            <p className="mt-1 text-sm text-[var(--muted)]">
                              {summary || t.admin.upsellNone}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <A
                              href={`/admin/product/${encodeURIComponent(p.id)}#upsell`}
                              className="inline-flex items-center gap-1 rounded-xl border border-sand-300 px-3 py-2 text-sm font-semibold hover:bg-sand-50"
                            >
                              <Pencil className="h-4 w-4" />
                              {t.admin.edit}
                            </A>
                            <button
                              type="button"
                              disabled={!dirty}
                              onClick={() => onSaveUpsell(p.id)}
                              className="inline-flex items-center gap-1 rounded-xl bg-brand-700 px-3 py-2 text-sm font-bold text-white hover:bg-brand-600 disabled:opacity-40"
                            >
                              <Gift className="h-4 w-4" />
                              {t.admin.upsellSave}
                            </button>
                          </div>
                        </div>
                        <ProductQtyOffersEditor
                          product={p}
                          categories={categories}
                          locale={locale}
                          qtyOffers={draft}
                          onChange={(offers) =>
                            setQtyOffersDraft((d) => ({ ...d, [p.id]: offers }))
                          }
                          compact
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === "currencies" && (
            <div>
              <h2 className="mb-2 text-xl font-semibold">{t.admin.currencies}</h2>
              <p className="mb-6 text-sm text-[var(--muted)]">
                {locale === "ar"
                  ? "عدّل سعر كل عملة مقابل 1 دولار أمريكي، ثم احفظ."
                  : "Edit each rate vs 1 USD, then save."}
              </p>
              <div className="space-y-3">
                {CURRENCIES.map((c) => (
                  <label
                    key={c.code}
                    className="flex flex-wrap items-center gap-3 rounded-xl border border-sand-200 bg-white p-4"
                  >
                    <span className="w-28 font-semibold">
                      {c.code} · {c.symbol}
                    </span>
                    <input
                      type="number"
                      step="any"
                      min="0"
                      className="min-w-[140px] flex-1 rounded-xl border border-sand-300 px-3 py-2"
                      value={rateDraft[c.code] ?? ""}
                      onChange={(e) =>
                        setRateDraft((d) => ({
                          ...d,
                          [c.code]: e.target.value,
                        }))
                      }
                    />
                  </label>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  className="rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-white"
                  style={{ pointerEvents: "auto" }}
                  onClick={() => {
                    const next: Record<string, number> = {};
                    for (const c of CURRENCIES) {
                      const n = Number(rateDraft[c.code]);
                      if (n > 0) next[c.code] = n;
                    }
                    setCurrencyRates(next as typeof currencyRates);
                    setFlash(
                      locale === "ar" ? "تم حفظ العملات ✓" : "Rates saved ✓"
                    );
                    window.setTimeout(() => setFlash(""), 2500);
                  }}
                >
                  {t.admin.save}
                </button>
                <button
                  type="button"
                  className="rounded-xl border border-sand-300 px-5 py-3 text-sm font-semibold"
                  style={{ pointerEvents: "auto" }}
                  onClick={() => {
                    resetCurrencyRates();
                    setFlash(
                      locale === "ar"
                        ? "تمت إعادة الأسعار الافتراضية"
                        : "Defaults restored"
                    );
                    window.setTimeout(() => setFlash(""), 2500);
                  }}
                >
                  {locale === "ar" ? "افتراضي" : "Defaults"}
                </button>
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">
                  {showTrash
                    ? locale === "ar"
                      ? "سلة المحذوفات"
                      : locale === "es"
                        ? "Papelera"
                        : "Trash"
                    : t.admin.orders}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowTrash((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-xl border border-sand-300 px-3 py-2 text-sm font-semibold hover:bg-sand-50"
                >
                  {showTrash ? null : <Trash2 className="h-4 w-4" />}
                  {showTrash
                    ? locale === "ar"
                      ? "← الرجوع للطلبات"
                      : locale === "es"
                        ? "← Volver a pedidos"
                        : "← Back to orders"
                    : locale === "ar"
                      ? "سلة المحذوفات"
                      : locale === "es"
                        ? "Papelera"
                        : "Trash"}
                </button>
              </div>
              {showTrash ? (
                trashOrders === null ? (
                  <p className="text-[var(--muted)]">…</p>
                ) : trashOrders.length === 0 ? (
                  <p className="text-[var(--muted)]">
                    {locale === "ar" ? "السلة فارغة" : locale === "es" ? "La papelera está vacía" : "Trash is empty"}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {trashOrders.map((o) => (
                      <div
                        key={o.id}
                        className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-sand-200 bg-white p-4 opacity-90"
                      >
                        <div>
                          <p className="font-semibold">{o.customer.name}</p>
                          <p className="text-sm text-[var(--muted)]">
                            {o.customer.phone} · {o.country}
                          </p>
                          <p className="mt-1 text-xs text-[var(--muted)]">
                            {new Date(o.createdAt).toLocaleString(locale === "ar" ? "fr-FR" : "en-US")}
                            {o.deletedAt
                              ? ` · ${locale === "ar" ? "حُذف" : "deleted"} ${new Date(o.deletedAt).toLocaleString(locale === "ar" ? "fr-FR" : "en-US")}`
                              : ""}
                          </p>
                        </div>
                        <div className="text-end">
                          <p className="font-bold text-brand-800">
                            {formatPrice(o.totalUSD, o.currency, locale)}
                          </p>
                          <button
                            type="button"
                            onClick={() => void restoreOrder(o)}
                            disabled={restoringOrderId === o.id}
                            className="mt-3 inline-flex items-center gap-1 rounded-xl border-2 border-brand-300 bg-brand-50 px-3 py-2 text-sm font-bold text-brand-800 hover:bg-brand-100 disabled:opacity-50"
                          >
                            {locale === "ar" ? "استرجاع" : locale === "es" ? "Restaurar" : "Restore"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : ordersByCountry.length === 0 ? (
                <p className="text-[var(--muted)]">
                  {locale === "ar" ? "لا توجد طلبات بعد" : "No orders yet"}
                </p>
              ) : (
                <div className="space-y-8">
                  {ordersByCountry.map((group) => {
                    const known = isValidCountry(group.code);
                    const info = known ? getCountry(group.code) : null;
                    const countryName = info
                      ? locale === "ar"
                        ? info.nameAr
                        : locale === "es"
                          ? info.nameEs ?? info.nameEn
                          : info.nameEn
                      : group.code;
                    return (
                <section key={group.code}>
                  <h3 className="mb-3 flex items-center gap-2 border-b border-sand-200 pb-2 text-lg font-semibold">
                    {info ? <span aria-hidden>{info.flag}</span> : null}
                    <span>{countryName}</span>
                    <span className="rounded-full bg-sand-100 px-2 py-0.5 text-xs font-bold text-ink-800">
                      {group.orders.length}
                    </span>
                  </h3>
                {group.orders.length === 0 ? (
                  <p className="text-sm text-[var(--muted)]">
                    {locale === "ar" ? "لا توجد طلبات بعد" : locale === "es" ? "Sin pedidos todavía" : "No orders yet"}
                  </p>
                ) : null}
                <div className="space-y-3">
                  {group.orders.map((o) => {
                    const addressLine = formatOrderCustomerAddress(o.customer);
                    return (
                    <div
                      key={o.id}
                      className="rounded-2xl border border-sand-200 bg-white p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{o.customer.name}</p>
                          <p className="text-sm text-[var(--muted)]">
                            {o.customer.phone} · {o.country}
                          </p>
                          <ul className="mt-2 text-sm font-medium text-ink-800">
                            {o.items.map((item) => {
                              const p = products.find((x) => x.id === item.productId);
                              const label = p
                                ? (locale === "ar" ? p.nameAr : locale === "es" ? p.nameEs ?? p.nameEn : p.nameEn)
                                : item.productId;
                              return (
                                <li key={item.productId}>
                                  {item.quantity} × {label}
                                </li>
                              );
                            })}
                          </ul>
                          {addressLine ? (
                            <p className="mt-2 text-sm text-ink-800">
                              {t.checkout.address}: {addressLine}
                            </p>
                          ) : null}
                          {o.customer.notes?.trim() ? (
                            <p className="mt-1 text-sm text-[var(--muted)]">
                              {t.checkout.notes}: {o.customer.notes}
                            </p>
                          ) : null}
                          <p className="mt-1 text-xs text-[var(--muted)]">
                            {new Date(o.createdAt).toLocaleString(
                              locale === "ar" ? "fr-FR" : "en-US"
                            )}
                          </p>
                        </div>
                        <div className="text-end">
                          <p className="font-bold text-brand-800">
                            {formatPrice(o.totalUSD, o.currency, locale)}
                          </p>
                          <p className="text-xs uppercase tracking-wide text-brand-600">
                            COD · {o.status}
                          </p>
                          <button
                            type="button"
                            onClick={() => void removeOrder(o)}
                            disabled={deletingOrderId === o.id}
                            className="mt-3 inline-flex items-center gap-1 rounded-xl border-2 border-red-300 bg-red-50 px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-100 disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" />
                            {locale === "ar" ? "حذف" : locale === "es" ? "Eliminar" : "Delete"}
                          </button>
                        </div>
                      </div>
                    </div>
                    );
                  })}
                </div>
                </section>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[var(--muted)]">
          …
        </div>
      }
    >
      <AdminDashboard />
    </Suspense>
  );
}
