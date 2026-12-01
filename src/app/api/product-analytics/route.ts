import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdminSessionToken } from "@/lib/admin-auth";
import {
  countProductOrders,
  listProductViewCounts,
  recordProductView,
} from "@/lib/product-analytics";
import { listOrderBlobs } from "@/lib/orders-blob";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function isAdmin() {
  const jar = await cookies();
  return verifyAdminSessionToken(jar.get(ADMIN_COOKIE)?.value).ok;
}

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (!raw || raw.length > 2000) {
      return NextResponse.json({ ok: false, error: "bad payload" }, { status: 400 });
    }

    let payload: unknown;
    try {
      payload = JSON.parse(raw);
    } catch {
      return NextResponse.json({ ok: false, error: "bad payload" }, { status: 400 });
    }

    if (
      !payload ||
      typeof payload !== "object" ||
      !("productId" in payload) ||
      !("sessionId" in payload) ||
      typeof payload.productId !== "string" ||
      !payload.productId.trim() ||
      payload.productId.trim() !== payload.productId ||
      payload.productId.length > 160 ||
      typeof payload.sessionId !== "string" ||
      !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(payload.sessionId)
    ) {
      return NextResponse.json({ ok: false, error: "bad payload" }, { status: 400 });
    }

    await recordProductView(payload.productId, payload.sessionId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("product view tracking failed", err);
    return NextResponse.json({ ok: false, error: "tracking unavailable" }, { status: 503 });
  }
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  try {
    const [views, orders] = await Promise.all([
      listProductViewCounts(),
      listOrderBlobs(),
    ]);
    return NextResponse.json(
      { ok: true, views, orders: countProductOrders(orders) },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    console.error("product analytics load failed", err);
    return NextResponse.json({ ok: false, error: "analytics unavailable" }, { status: 503 });
  }
}
