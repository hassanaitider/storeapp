import { ENGLISH_PIXEL_ID } from "@/lib/meta-pixels";

/** Public Meta Pixel ID — أبو يحيى only (9644…). Never use 1751… (محمد). */
export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ||
  process.env.FB_PIXEL_ID?.trim() ||
  "964436486676478";

export function isMetaPixelConfigured(): boolean {
  return META_PIXEL_ID.length > 0;
}

/**
 * Server-only Conversions API token.
 * Prefer FB_CAPI_TOKEN (Events Manager → Settings → Generate access token).
 * META_CAPI_ACCESS_TOKEN kept as fallback.
 */
export function getMetaCapiAccessToken(): string | null {
  const token =
    process.env.FB_CAPI_TOKEN?.trim() ||
    process.env.META_CAPI_ACCESS_TOKEN?.trim();
  return token || null;
}

/** Server Pixel ID for Graph API */
export function getFbPixelId(): string {
  return (
    process.env.FB_PIXEL_ID?.trim() ||
    process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ||
    "964436486676478"
  );
}

/** Arab-markets pixel (Morocco, Gulf…); its CAPI token lives in FB_CAPI_TOKEN_ARAB. */
export const ARAB_CAPI_PIXEL_ID = "2098415630739868";

export type CapiTarget = { pixelId: string; accessToken: string };

/** Pixel + token pair for a browser pixel ID; null when that pixel has no server token. */
export function getCapiTarget(pixelId?: string | null): CapiTarget | null {
  const id = pixelId?.trim() || getFbPixelId();
  if (id === ARAB_CAPI_PIXEL_ID) {
    const token = process.env.FB_CAPI_TOKEN_ARAB?.trim();
    return token ? { pixelId: id, accessToken: token } : null;
  }
  if (id === ENGLISH_PIXEL_ID) {
    const token = process.env.FB_CAPI_TOKEN_ENGLISH?.trim();
    if (!token) {
      console.warn("English pixel CAPI skipped: FB_CAPI_TOKEN_ENGLISH is not configured");
    }
    return token ? { pixelId: id, accessToken: token } : null;
  }
  if (id !== getFbPixelId()) return null;
  const token = getMetaCapiAccessToken();
  return token ? { pixelId: id, accessToken: token } : null;
}

/** All configured CAPI targets (one per pixel that has a token). */
export function getCapiTargets(pixelIds?: string[] | null): CapiTarget[] {
  const ids = pixelIds?.length ? pixelIds : [getFbPixelId(), ARAB_CAPI_PIXEL_ID];
  const out: CapiTarget[] = [];
  for (const id of ids) {
    const t = getCapiTarget(id);
    if (t && !out.some((o) => o.pixelId === t.pixelId)) out.push(t);
  }
  return out;
}

/** Graph API version for CAPI */
export const META_GRAPH_API_VERSION = "v19.0";
