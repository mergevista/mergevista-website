import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { brand } from "./lib/brand";

const siteUrl = brand.websiteUrl;
const title = "MergeVista | M&A Integration, Separation & TSA Execution";
const description =
  "MergeVista connects functional and technology workstreams, inventories, dependencies and governance across separation, integration, stabilization and TSA exit.";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "MergeVista",
    title,
    description,
    images: [
      {
        url: "/og-mergevista.png",
        width: 1200,
        height: 630,
        alt: "MergeVista — M&A Integration, Separation and TSA Execution Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-mergevista.png"],
  },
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
      name: brand.legalName,
      url: siteUrl,
      logo: `${siteUrl}/brand/mergevista-favicon-512.png`,
      description,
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
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: brand.productName,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "M&A integration, separation and TSA execution platform",
      operatingSystem: "Web",
      url: siteUrl,
      description,
      provider: { "@id": `${siteUrl}/#organization` },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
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
