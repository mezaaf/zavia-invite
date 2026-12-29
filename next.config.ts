import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Stable in Next.js 16 (replaces experimental.ppr / experimental.dynamicIO)
  cacheComponents: true,
  partialPrefetching: true,
  // Disable Vercel Image Optimization to preserve free-tier quota
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
