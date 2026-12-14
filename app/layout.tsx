import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/inter'
import '@fontsource-variable/bricolage-grotesque'
import './globals.css'

import { site } from '@/lib/site'

// Absolute URLs for social images need a base. Set NEXT_PUBLIC_SITE_URL on the
// host, for example https://gokulnandakumar.com, so link previews resolve.
export const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: `${site.name} — Brand, product and web`,
    template: `%s — ${site.name}`,
  },
  description:
    'Gokul Nandakumar designs and builds brands, products and websites in Dubai. Flagship work: StockPilot AI, store inventory management software.',
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    'Gokul Nandakumar',
    'product designer Dubai',
    'web engineer Dubai',
    'brand identity',
    'StockPilot AI',
    'store inventory management',
  ],
  icons: { icon: '/favicon.svg' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    title: `${site.name} — Brand, product and web`,
    description:
      'Brands, products and websites worth looking at. Based in Dubai. Flagship work: StockPilot AI, store inventory management.',
    siteName: site.name,
    locale: 'en_AE',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — Brand, product and web`,
    description: 'Brands, products and websites worth looking at. Dubai. Flagship: StockPilot AI.',
  },
}

export const viewport: Viewport = {
  themeColor: '#eeece4',
  colorScheme: 'light',
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'Designer and engineer',
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
  knowsAbout: ['Brand identity', 'Product design', 'Interface systems', 'Web engineering'],
  sameAs: ['https://stockpilotai.trade'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks motion as available before first paint, so reveals never flash.
            The class is removed again when the reader asks for less motion. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion-ok')}catch(e){}",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
