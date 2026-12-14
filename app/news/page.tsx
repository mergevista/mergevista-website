import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { pageMetadata } from "../lib/seo";
import { pilotAnnouncement } from "./pilot-announcement";

export const metadata = pageMetadata(
  "Company News | MergeVista",
  "Read company announcements, launch updates and partnership news from MergeVista.",
  "/news",
);

export default function NewsPage() {
  const { date, dateLabel, path, summary, title } = pilotAnnouncement;
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[1232px] px-5 pt-10 pb-16 sm:pt-12 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="pb-7 sm:pb-9">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>MergeVista</p>
          <h1 className={`mt-3 ${typeScale.heroTitle}`}>Company News</h1>
        </div>
        <article aria-labelledby="latest-announcement" className="grid border-y border-zinc-200 sm:grid-cols-[12rem_minmax(0,1fr)] lg:grid-cols-[15rem_minmax(0,1fr)]">
          <div className="border-b border-zinc-200 bg-[#f5f8fc] px-4 py-4 sm:border-r sm:border-b-0 sm:px-5 sm:py-7 lg:px-6">
            <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Latest announcement</p>
            <time dateTime={date} className={`mt-1 block text-zinc-600 ${typeScale.detail}`}>{dateLabel}</time>
          </div>
          <Link href={path} className="group block px-4 py-6 transition-colors hover:bg-[#fafbfd] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1559a6] sm:px-7 sm:py-7 lg:px-9">
            <h2 id="latest-announcement" className={`max-w-3xl leading-snug tracking-tight group-hover:text-[#1559a6] ${typeScale.featureTitle}`}>{title}</h2>
            <p className={`mt-3 max-w-2xl text-zinc-600 ${typeScale.body}`}>{summary}</p>
            <span className={`mt-4 inline-flex items-center gap-2 text-[#1559a6] underline-offset-4 group-hover:underline ${typeScale.link}`}>
              Read the pilot announcement <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </Link>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
