import type { NextConfig } from 'next'

// The normal build stays a full Next app. `NEXT_STATIC_EXPORT=1` turns it into
// a folder of files for a static host, which is what the Pages workflow uses.
const staticExport = process.env.NEXT_STATIC_EXPORT === '1'
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // No dev badge in the corner of the page.
  devIndicators: false,
  ...(staticExport ? { output: 'export' as const } : {}),
  ...(basePath ? { basePath } : {}),
}

export default nextConfig
