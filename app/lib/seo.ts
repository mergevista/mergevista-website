import type { Metadata } from "next";
import { brand, canonicalUrl } from "./brand";

type ShareImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

export const sitePreview: ShareImage = {
  url: "/og-mergevista.png",
  width: 1200,
  height: 630,
  alt: "MergeVista — M&A Integration, Separation and TSA Execution Platform",
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = sitePreview,
): Metadata {
  const url = path === "/" ? brand.websiteUrl : canonicalUrl(path);

  return {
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
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type: "website",
      url,
      siteName: brand.productName,
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

type ArticleMetadata = {
  title: string;
  seoTitle: string;
  description: string;
  path: string;
  published: string;
  image?: ShareImage;
  section?: "Insights" | "Company News";
};

export function articleMetadata({
  title,
  seoTitle,
  description,
  path,
  published,
  image = sitePreview,
  section = "Insights",
}: ArticleMetadata): Metadata {
  const base = pageMetadata(seoTitle, description, path, image);
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      title,
      type: "article",
      publishedTime: published,
      section,
    },
    twitter: {
      ...base.twitter,
      card: "summary_large_image",
      title,
    },
  };
}
