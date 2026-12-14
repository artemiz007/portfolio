import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // No dev badge in the corner of the page.
  devIndicators: false,
}

export default nextConfig
