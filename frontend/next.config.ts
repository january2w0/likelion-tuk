import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the development server available while CI or local checks build elsewhere.
  distDir: process.env.NEXT_BUILD_DIR ?? ".next",
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
