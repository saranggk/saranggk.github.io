import type { NextConfig } from "next";

// Static export for GitHub Pages (https://saranggk.github.io).
// Cache Components and Partial Prefetching are not supported with
// `output: "export"`, so they stay off.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    // Pin the project root (a stray lockfile in the home folder confuses detection).
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
