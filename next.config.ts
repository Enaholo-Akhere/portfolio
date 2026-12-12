import type { NextConfig } from "next";

// Static export: every page is prerendered to plain HTML at build time and
// served from Netlify's CDN. cacheComponents / partialPrefetching are not
// supported with `output: "export"` (see node_modules/next/dist/docs/app/guides/static-exports.md).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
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
