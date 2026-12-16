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

export const metadata: Metadata = {
  title: "Gokul Nandakumar — Product Designer & Web Engineer, Dubai",
  description,
  authors: [{ name: "Gokul Nandakumar" }],
  openGraph: {
    title: "Gokul Nandakumar — Product Designer & Web Engineer",
    description,
    type: "website",
    locale: "en_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gokul Nandakumar — Product Designer & Web Engineer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f4efe6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
