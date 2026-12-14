import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import JsonLd from "./components/JsonLd";
import { brand } from "./lib/brand";
import { pageMetadata } from "./lib/seo";

const siteUrl = brand.websiteUrl;
const title = "MergeVista | M&A Integration, Separation & TSA Execution";
const description =
  "MergeVista is an AI-powered M&A execution platform for integration, separation, Day 1 readiness and TSA exit across functional and technology teams.";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...pageMetadata(title, description, "/"),
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      {
        url: "/brand/mergevista-tab-icon-v8-16.png",
        type: "image/png",
        sizes: "16x16",
      },
      {
        url: "/brand/mergevista-tab-icon-v8-32.png",
        type: "image/png",
        sizes: "32x32",
      },
      {
        url: "/brand/mergevista-tab-icon-v8-48.png",
        type: "image/png",
        sizes: "48x48",
      },
      {
        url: "/brand/mergevista-tab-icon-v8-64.png",
        type: "image/png",
        sizes: "64x64",
      },
    ],
    shortcut: "/brand/mergevista-tab-icon-v8-32.png",
    apple: "/brand/mergevista-apple-icon-v8.png",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: brand.productName,
      legalName: brand.legalName,
      url: siteUrl,
      logo: `${siteUrl}/brand/mergevista-favicon-512.png`,
      description,
      sameAs: Object.values(brand.socialProfiles),
      address: {
        "@type": "PostalAddress",
        streetAddress: "9355 John W. Elliott Drive, Suite 25",
        addressLocality: "Frisco",
        addressRegion: "TX",
        postalCode: "75033",
        addressCountry: "US",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "MergeVista",
      description,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <JsonLd data={structuredData} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XJ3E9KR8JG"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XJ3E9KR8JG');`}
        </Script>
      </body>
    </html>
  );
}
