import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the development server available while CI or local checks build elsewhere.
  distDir: process.env.NEXT_BUILD_DIR ?? ".next",
  devIndicators: false,
  experimental: {
    // Turbopack's persistent cache is pathologically slow on this Windows workspace.
    // Keep its in-memory incremental cache while avoiding multi-second disk compaction.
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
