import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { site } from "@/lib/site";
import { tokens } from "@/lib/tokens";
import { z } from "@/lib/constants";
import { DotLattice } from "@/components/dotmatrix/DotLattice";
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

// Mono is reserved for code. Nothing else in the UI sets it.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const description =
  "Data scientist working end to end: credit risk modeling, predictive analytics, and machine learning pipelines. Projects, case studies, and technical writing.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} - Data Scientist | Engineer`,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    "Data Scientist",
    "Machine Learning",
    "Credit Risk",
    "Predictive Analytics",
    "Python",
    "XGBoost",
    "SQL",
    "Data Engineering",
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
    title: `${site.name} - Data Scientist | Engineer`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} - Data Scientist | Engineer`,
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
  jobTitle: "Data Scientist | Engineer",
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  sameAs: [site.socials.github, site.socials.linkedin, site.socials.x],
  knowsAbout: [
    "Credit Risk Modeling",
    "Machine Learning",
    "Predictive Analytics",
    "Python",
    "XGBoost",
    "SQL",
    "Data Engineering",
    "Retrieval Augmented Generation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="relative min-h-[100dvh]">
        <JsonLd data={personJsonLd} />
        <DotLattice />
        <SkipLink />

        <div
          className="xl:max-w-frame xl:border-line relative mx-auto flex min-h-[100dvh] w-full flex-col xl:border-x"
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
