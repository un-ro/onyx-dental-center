import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/data/legacy-redirects";

const nextConfig: NextConfig = {
  /* config options here */
  // serverExternalPackages: ["yjs"],
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/blogs",
        destination: "/blogs/en",
        permanent: true,
      },
      {
        source: "/location/klinik-gigi-karawaci",
        destination: "/location/klinik-gigi-terdekat-karawaci",
        permanent: true,
      },
      ...Object.entries(legacyRedirects).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    return [
      {
        source: "/sitemap.xml",
        destination: "/api/sitemap",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/_next/static/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/assets/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
    ];
  },
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 1080, 1920],
    imageSizes: [64, 256],
    qualities: [75],
    minimumCacheTTL: 2678400, // 31 days
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "api.onyxdentalcenter.id",
      },
    ],
  },
};

export default nextConfig;
