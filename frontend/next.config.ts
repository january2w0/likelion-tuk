import type { NextConfig } from "next";
import { hostname } from "node:os";

const nextConfig: NextConfig = {
  // Permit the local machine hostname used by preview browsers in development.
  allowedDevOrigins: [hostname()],
  cacheComponents: true,
  // Keep the development server available while CI or local checks build elsewhere.
  distDir: process.env.NEXT_BUILD_DIR ?? ".next",
  devIndicators: false,
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "github.com",
      },
      {
        protocol: "https",
        hostname: "prod-files-secure.s3.us-west-2.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
};

export default nextConfig;
