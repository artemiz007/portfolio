import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    // Must match CAPTURE_REVISION in lib/stockpilot.ts. Bump both together
    // after refreshing the real screenshots in public/captures.
    localPatterns: [
      {
        pathname: "/captures/**",
        search: "?v=2026-12-16",
      },
    ],
  },
};

export default nextConfig;
