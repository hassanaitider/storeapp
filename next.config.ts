import type { NextConfig } from "next";

const LONG_CACHE = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    // Cap variants — product UI rarely needs 2K+ srcsets on mobile storefronts
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
      {
        protocol: "https",
        hostname: "*.blob.vercel-storage.com",
      },
    ],
  },
  // The old "clear-view-storage-organizer" listing was retired in the French-speaking
  // markets and replaced by test-organizer-xx; keep old ad/shared links working.
  async redirects() {
    // InspectPro is listed in the shop as inspect-pen-xx; its card opens the dedicated page.
    const inspectPen = [
      { source: "/:cc/product/inspect-pen-:cc2", destination: "/inspect-pen?country=:cc", permanent: false },
      { source: "/product/inspect-pen-:cc", destination: "/inspect-pen?country=:cc", permanent: false },
    ];
    return [...inspectPen, ...["cm", "ml", "ci", "cg"].flatMap((c) => [
      {
        source: `/${c}/product/clear-view-storage-organizer-${c}`,
        destination: `/${c}/product/test-organizer-${c}`,
        permanent: true,
      },
      {
        source: `/product/clear-view-storage-organizer-${c}`,
        destination: `/${c}/product/test-organizer-${c}`,
        permanent: true,
      },
    ])];
  },
  async headers() {
    return [
      {
        source: "/products/:path*",
        headers: [{ key: "Cache-Control", value: LONG_CACHE }],
      },
      {
        source: "/categories/:path*",
        headers: [{ key: "Cache-Control", value: LONG_CACHE }],
      },
      {
        source: "/brand/:path*",
        headers: [{ key: "Cache-Control", value: LONG_CACHE }],
      },
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: LONG_CACHE }],
      },
      {
        source: "/uploads/:path*",
        headers: [{ key: "Cache-Control", value: LONG_CACHE }],
      },
      {
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: LONG_CACHE }],
      },
      {
        source: "/_next/image",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
};

export default nextConfig;
