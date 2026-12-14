import Link from "next/link";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { Button } from "../../components/poc/button";
import { marketingType as typeScale } from "../../lib/marketingTypography";
import { articleMetadata } from "../../lib/seo";
import ArticleStructuredData from "../../insights/ArticleStructuredData";
import { pilotAnnouncement } from "../pilot-announcement";

const { date, dateLabel, path, summary, title } = pilotAnnouncement;
const socialImage = "/og-early-customer-pilot.png";

export const metadata = articleMetadata({
  title,
  seoTitle: "MergeVista Early Customer Pilot Program",
  description: "MergeVista invites enterprises, PE-backed businesses and M&A delivery partners to apply for guided customer pilots ahead of its January 2027 launch.",
  path,
  published: date,
  section: "Company News",
  image: { url: socialImage, width: 1200, height: 630, alt: "MergeVista Early Customer Pilot Program ahead of the January 2027 launch" },
});

export default function PilotAnnouncementPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
        <ArticleStructuredData title={title} description={summary} path={path} published={date} image={socialImage} authorName="MergeVista" authorPath="/about" />
        <Link href="/news" className={`text-[#1559a6] ${typeScale.link}`}>← Back to Company News</Link>
        <article className="mt-8">
          <time dateTime={date} className={`text-zinc-600 ${typeScale.detail}`}>{dateLabel}</time>
          <h1 className={`mt-4 leading-tight ${typeScale.sectionTitle}`}>{title}</h1>
          <div className={`mt-8 space-y-5 text-zinc-700 ${typeScale.body}`}>
            <p>{summary}</p>
            <p>MergeVista is an AI-powered software platform that simplifies and orchestrates complex M&amp;A execution, accelerating outcomes, reducing risk and improving control. It brings functional and technology workstreams, inventories, contracts, TSA obligations and execution plans into one connected platform, helping teams move beyond disconnected spreadsheets, emails and manual status tracking.</p>
            <p>Each pilot will focus on an agreed integration, separation or TSA exit need, with defined objectives, guided onboarding and support from the founding team. Experienced M&amp;A practitioners can also support execution where required.</p>
            <p>Organizations with an active or upcoming transaction are invited to discuss a suitable pilot scope.</p>
          </div>
          <div className="mt-9 rounded-xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8">
            <h2 className={typeScale.featureTitle}>Interested in participating?</h2>
            <p className={`mt-3 text-zinc-700 ${typeScale.body}`}>Contact <a className="break-all text-[#1559a6] underline" href="mailto:Manoj.Pillai@mergevista.com">Manoj.Pillai@mergevista.com</a> to discuss a pilot.</p>
            <Button asChild variant="outline" className="mt-5">
              <Link href="/product-demo">Watch the two-minute demo</Link>
            </Button>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
