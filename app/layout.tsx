import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DotScale | Ecommerce Growth Partner for D2C Brands",
  description:
    "DotScale helps ecommerce brands grow through Meta Ads, Google Ads, AI Search Optimization, and Organic Growth. Trusted by 15+ brands across India and international markets.",
  keywords: [
    "Ecommerce Growth Partner",
    "Growth Marketing",
    "Ecommerce Marketing",
    "Digital Marketing",
    "Meta Ads",
    "Google Ads",
    "AI Search Optimization",
    "D2C Brand Growth",
    "Ecommerce Agency India",
  ],
  authors: [{ name: "Dhana Prasath", url: "https://www.dotscale.in" }],
  creator: "DotScale",
  publisher: "DotScale",
  metadataBase: new URL("https://www.dotscale.in"),
  alternates: {
    canonical: "https://www.dotscale.in",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.dotscale.in",
    siteName: "DotScale",
    title: "DotScale | Ecommerce Growth Partner for D2C Brands",
    description:
      "DotScale helps ecommerce brands grow through Meta Ads, Google Ads, AI Search Optimization, and Organic Growth. Trusted by 15+ brands across India and international markets.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DotScale - Ecommerce Growth Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DotScale | Ecommerce Growth Partner for D2C Brands",
    description:
      "DotScale helps ecommerce brands grow through Meta Ads, Google Ads, AI Search Optimization, and Organic Growth.",
    images: ["/og-image.png"],
    creator: "@dotscale",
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "DotScale",
  url: "https://www.dotscale.in",
  logo: "https://www.dotscale.in/logo.png",
  description:
    "DotScale helps ecommerce brands grow through Meta Ads, Google Ads, AI Search Optimization, and Organic Growth.",
  founder: {
    "@type": "Person",
    name: "Dhana Prasath",
    jobTitle: "Founder & Ecommerce Growth Marketer",
  },
  areaServed: ["India", "United Kingdom", "Europe", "UAE"],
  serviceType: [
    "Ecommerce Growth Marketing",
    "Meta Ads",
    "Google Ads",
    "SEO",
    "AI Search Optimization",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-8220776439",
    email: "dhanaprasath20@gmail.com",
    contactType: "customer service",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
