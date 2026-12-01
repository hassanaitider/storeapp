import { createHash } from "crypto";
import { list, put } from "@vercel/blob";
import type { Order } from "@/lib/types";

const PRODUCT_VIEWS_PREFIX = "analytics/product-views/";

function blobToken() {
  return process.env.BLOB_READ_WRITE_TOKEN || undefined;
}

export async function recordProductView(
  productId: string,
  sessionId: string
): Promise<void> {
  const token = blobToken();
  if (!token) throw new Error("BLOB_READ_WRITE_TOKEN is missing");

  const productPath = encodeURIComponent(productId);
  const sessionHash = createHash("sha256")
    .update(`${sessionId}\0${productId}`)
    .digest("hex");

  await put(
    `${PRODUCT_VIEWS_PREFIX}${productPath}/${sessionHash}.json`,
    JSON.stringify({ productId, viewedAt: new Date().toISOString() }),
    {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      token,
    }
  );
}

export async function listProductViewCounts(): Promise<Record<string, number>> {
  const token = blobToken();
  if (!token) throw new Error("BLOB_READ_WRITE_TOKEN is missing");

  const counts = new Map<string, number>();
  let cursor: string | undefined;
  do {
    const page = await list({
      prefix: PRODUCT_VIEWS_PREFIX,
      cursor,
      limit: 1000,
      token,
    });
    for (const blob of page.blobs) {
      const encodedId = blob.pathname.slice(PRODUCT_VIEWS_PREFIX.length).split("/")[0];
      if (!encodedId) continue;
      const productId = decodeURIComponent(encodedId);
      counts.set(productId, (counts.get(productId) ?? 0) + 1);
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  return Object.fromEntries(counts);
}

export function countProductOrders(orders: Order[]): Record<string, number> {
  const counts = new Map<string, number>();
  for (const order of orders) {
    for (const productId of new Set(order.items.map((item) => item.productId))) {
      counts.set(productId, (counts.get(productId) ?? 0) + 1);
    }
  }
  return Object.fromEntries(counts);
}
