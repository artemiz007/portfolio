import type { NextConfig } from "next";

// The normal build stays a full Next app. `NEXT_STATIC_EXPORT=1` turns it into
// a folder of files for a static host, which is what the Pages workflow uses.
const staticExport = process.env.NEXT_STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  ...(staticExport ? { output: "export" as const } : {}),
  ...(basePath ? { basePath } : {}),
  images: {
    // A static host has no image optimiser, so serve the real captures as-is.
    unoptimized: staticExport,
    // Must match CAPTURE_REVISION in lib/stockpilot.ts. Bump both together
    // after refreshing the real screenshots in public/captures.
    localPatterns: [
      {
        pathname: `${basePath ?? ""}/captures/**`,
        search: "?v=2026-12-16",
      },
      {
        pathname: `${basePath ?? ""}/gokul.jpg`,
      },
    ],
  },
};

export default nextConfig;
