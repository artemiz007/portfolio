import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { DM_Sans, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans-base",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-base",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-base",
  display: "swap",
});

const description =
  "Gokul Nandakumar is a Dubai-based product designer and web engineer. He turns operational complexity into brand systems, product interfaces, and Next.js web products that make the next action obvious. Selected work includes StockPilot AI.";

const title = "Gokul Nandakumar — Product Designer & Web Engineer, Dubai";

// Set NEXT_PUBLIC_SITE_URL on the host, for example
// https://artemiz007.github.io/portfolio, so share images resolve to an
// absolute URL. The trailing slash matters when the site lives under a path.
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const siteBase = rawSiteUrl.endsWith("/") ? rawSiteUrl : `${rawSiteUrl}/`;
const shareImageUrl = new URL("og.png", siteBase);

const shareImage = {
  url: shareImageUrl,
  width: 1200,
  height: 630,
  alt: "Gokul Nandakumar — clear interfaces for work that cannot wait. Product designer and web engineer in Dubai.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteBase),
  title: {
    default: title,
    template: "%s — Gokul Nandakumar",
  },
  description,
  applicationName: "Gokul Nandakumar",
  authors: [{ name: "Gokul Nandakumar" }],
  creator: "Gokul Nandakumar",
  keywords: [
    "Gokul Nandakumar",
    "product designer Dubai",
    "web engineer Dubai",
    "brand systems",
    "product UX UI",
    "responsive web build",
    "StockPilot AI",
    "store inventory management",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: siteBase,
    siteName: "Gokul Nandakumar",
    locale: "en_AE",
    title,
    description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4efe6",
  colorScheme: "light",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gokul Nandakumar",
  jobTitle: "Product designer and web engineer",
  description:
    "Brand systems, product interfaces and responsive web builds. Dubai. Selected work: StockPilot AI.",
  email: "mailto:gokulnandan007@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  knowsAbout: [
    "Brand identity",
    "Product design",
    "Interface systems",
    "Web engineering",
  ],
  sameAs: ["https://stockpilotai.trade"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
