import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import DemoVideoCard from "../components/DemoVideoCard";
import JsonLd from "../components/JsonLd";
import { Button } from "../components/poc/button";
import { brand, canonicalUrl } from "../lib/brand";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { productDemo } from "../lib/productDemo";
import { pageMetadata } from "../lib/seo";

const title = "M&A Execution Platform Demo | MergeVista";
const description =
  "Watch the 2-minute MergeVista product tour. Follow inventories, contracts, and execution plans through Day 1 readiness and TSA exit in one workspace.";
const url = canonicalUrl(productDemo.path);
const baseMetadata = pageMetadata(title, description, productDemo.path, productDemo.preview);

export const metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    type: "video.other" as const,
    videos: [
      {
        url: productDemo.embedUrl,
        width: 1920,
        height: 1080,
        type: "text/html",
      },
    ],
  },
};

const videoData = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": `${url}#video`,
  name: "MergeVista Product Demo",
  url,
  description,
  thumbnailUrl: [canonicalUrl(productDemo.preview.url)],
  uploadDate: productDemo.uploaded,
  duration: productDemo.duration,
  embedUrl: productDemo.embedUrl,
  inLanguage: "en-US",
  mainEntityOfPage: { "@type": "WebPage", "@id": url },
  publisher: { "@id": `${brand.websiteUrl}/#organization` },
};

export default function ProductDemoPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <SiteHeader />
      <JsonLd data={videoData} />

      <section aria-labelledby="product-demo-heading">
        <div className="mx-auto max-w-[1024px] px-5 py-9 sm:py-12 lg:px-8 lg:py-14">
          <header className="mx-auto max-w-[42rem] text-center">
            <div className="flex items-center justify-center gap-3">
              <span className={`text-[#1559a6] ${typeScale.eyebrow}`}>Product tour</span>
              <span aria-hidden="true" className="h-3 w-px bg-zinc-300" />
              <span className={`inline-flex items-center gap-1.5 text-zinc-600 ${typeScale.caption}`}>
                <Clock3 aria-hidden="true" className="size-3.5" /> 2 min 22 sec
              </span>
            </div>
            <h1 id="product-demo-heading" className={`mt-3 ${typeScale.heroTitle}`}>
              See MergeVista in action
            </h1>
            <p className={`mx-auto mt-3 max-w-[36rem] text-zinc-600 ${typeScale.lead}`}>
              Follow a deal from inventory and contracts to execution plans, Day 1 readiness, and TSA exit.
            </p>
          </header>

          <figure className="mt-6 sm:mt-8">
            <DemoVideoCard priority inlinePlayback />
            <figcaption className={`mt-3 text-center text-zinc-500 ${typeScale.caption}`}>
              Product walkthrough with illustrative sample data
            </figcaption>
          </figure>

          <section aria-labelledby="guided-demo-heading" className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl border border-zinc-200 bg-[#f5f8fc] p-5 sm:px-7">
            <div>
              <h2 id="guided-demo-heading" className={typeScale.featureTitle}>Want a walkthrough for your deal?</h2>
              <p className={`mt-1 text-zinc-600 ${typeScale.body}`}>
                We’ll tailor it to your transaction and priorities.
              </p>
            </div>
            <Button asChild size="lg" className="shrink-0">
              <Link href="/book-a-demo">
                Book a guided demo
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </section>
        </div>
      </section>

      <SiteFooter bordered />
    </main>
  );
}
