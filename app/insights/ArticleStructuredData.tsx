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
  image = "/og-mergevista.png",
  authorName = "MergeVista Insights",
  authorPath = "/insights",
}: ArticleStructuredDataProps) {
  const url = `https://www.mergevista.com${path}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: published,
    dateModified: published,
    image: `https://www.mergevista.com${image}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Organization",
      name: authorName,
      url: `https://www.mergevista.com${authorPath}`,
    },
    publisher: {
      "@type": "Organization",
      name: "MergeVista LLC",
      url: "https://www.mergevista.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.mergevista.com/brand/mergevista-favicon-512.png",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
