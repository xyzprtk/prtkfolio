import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

import { site } from "@/lib/site";
import { tokens } from "@/lib/tokens";
import { z } from "@/lib/constants";
import { DotLattice } from "@/components/layout/DotLattice";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  // Only the three weights the UI actually uses. A weight nothing renders is a
  // font file the browser may still fetch.
  weight: ["400", "500", "600"],
  display: "swap",
});

// Dates, labels, nav and code.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Margin notes, year labels and the closing quote. Italic only, and never above
// the fold on a phone, so it is not worth preloading.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  preload: false,
});

const description =
  "Machine learning in production: recommendation systems at H&M Group, credit risk scorecards at Dun and Bradstreet, and notes on retrieval and MLOps.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} - Machine Learning Consultant`,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    "Machine Learning",
    "Recommendation Systems",
    "Retrieval and Ranking",
    "MLOps",
    "Credit Risk",
    "Python",
    "XGBoost",
    "SQL",
    "Portfolio",
    "Technical Blog",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  category: "technology",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [
        { url: "/rss.xml", title: `${site.name} - Blog` },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} - Machine Learning Consultant`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} - Machine Learning Consultant`,
    description,
    creator: "@xyzprtk",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: tokens.bg,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Machine Learning Consultant",
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressCountry: "IN",
  },
  sameAs: [site.socials.github, site.socials.linkedin, site.socials.x],
  knowsAbout: [
    "Machine Learning",
    "Recommendation Systems",
    "Retrieval and Ranking",
    "MLOps",
    "Credit Risk Modeling",
    "Python",
    "XGBoost",
    "SQL",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The attribute lets Next.js jump to the top on navigation, while links
    // within a page still scroll smoothly.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="relative min-h-[100dvh]">
        <JsonLd data={personJsonLd} />
        <DotLattice />
        <SkipLink />

        <div
          className="lg:max-w-frame lg:border-line relative mx-auto flex min-h-[100dvh] w-full flex-col lg:border-x"
          style={{ zIndex: z.content }}
        >
          <Nav />
          {/* The nav is sticky and in flow, so it reserves its own height. */}
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
