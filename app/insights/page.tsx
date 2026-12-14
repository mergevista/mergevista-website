import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { Button } from "../components/poc/button";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { pageMetadata } from "../lib/seo";
import InsightsLibrary from "./InsightsLibrary";

const pageTitle = "IT M&A Insights, Readiness & TSA Exit | MergeVista";
const pageDescription =
  "Practical insights on M&A integration, separation, Day 1 readiness, technology transitions, TSA operations, migration and evidence-based exit.";

export const metadata = pageMetadata(pageTitle, pageDescription, "/insights", {
  url: "/insights/social-interface-boundary.png",
  width: 1200,
  height: 630,
  alt: "Application interfaces crossing a seller-buyer separation boundary",
});

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <SiteHeader />
      <section aria-labelledby="insights-heading" className="mx-auto max-w-[1232px] px-5 pb-5 pt-9 sm:pt-12 lg:px-8 lg:pt-16">
        <h1 id="insights-heading" className={typeScale.heroTitle}>Insights</h1>
        <p className={`mt-3 text-zinc-600 ${typeScale.lead}`}>
          Practical perspectives on IT M&amp;A, from Day 1 readiness to TSA exit.
        </p>
      </section>

      <InsightsLibrary />

      <section aria-labelledby="insights-next-step" className="border-t border-zinc-200 bg-[#f6f8fc]">
        <div className="mx-auto grid max-w-[1232px] gap-6 px-5 py-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8 lg:py-12">
          <div>
            <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>From insight to execution</p>
            <h2 id="insights-next-step" className={`mt-2 leading-tight ${typeScale.sectionTitle}`}>Turn better thinking into better deal outcomes.</h2>
            <p className={`mt-2 text-zinc-600 ${typeScale.body}`}>
              See how MergeVista supports the complete IT M&amp;A journey.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/book-a-demo">Book a demo <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/platform">Explore platform</Link>
            </Button>
          </div>
        </div>
      </section>
      <SiteFooter bordered />
    </main>
  );
}
