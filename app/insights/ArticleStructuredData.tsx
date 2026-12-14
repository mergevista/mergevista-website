import JsonLd from "../components/JsonLd";
import { brand, canonicalUrl } from "../lib/brand";
import { sitePreview } from "../lib/seo";

type ArticleStructuredDataProps = {
  title: string;
  description: string;
  path: string;
  published: string;
  image?: string;
  authorName?: string;
  authorPath?: string;
};

export default function ArticleStructuredData({
  title,
  description,
  path,
  published,
  image,
  authorName = "MergeVista Insights",
  authorPath = "/insights",
}: ArticleStructuredDataProps) {
  const url = canonicalUrl(path);
  const isNews = path.startsWith("/news/");
  const collection = isNews
    ? { name: "Company News", path: "/news" }
    : { name: "Insights", path: "/insights" };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isNews ? "NewsArticle" : "Article",
        "@id": `${url}#article`,
        url,
        headline: title,
        description,
        inLanguage: "en-US",
        articleSection: collection.name,
        datePublished: published,
        ...(image && image !== sitePreview.url ? { image: [canonicalUrl(image)] } : {}),
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: {
          "@type": "Organization",
          name: authorName,
          url: canonicalUrl(authorPath),
        },
        publisher: { "@id": `${brand.websiteUrl}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: brand.websiteUrl },
          { "@type": "ListItem", position: 2, name: collection.name, item: canonicalUrl(collection.path) },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };

  return <JsonLd data={data} />;
}
