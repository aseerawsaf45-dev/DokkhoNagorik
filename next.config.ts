import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(self), geolocation=()",
  },
];

// The Cloudflare build (open-next.config.ts sets DOKKHO_TARGET) turns Cache Components off: the
// Cloudflare adapter can't run them yet, and the app doesn't use `use cache`, so nothing is lost.
const forCloudflare = process.env.DOKKHO_TARGET === "cloudflare";

const nextConfig: NextConfig = {
  cacheComponents: !forCloudflare,
  // The floating "N" badge is the Next.js dev tools button. It only shows in development.
  devIndicators: false,
  partialPrefetching: !forCloudflare,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
