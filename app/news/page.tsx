import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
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
      <main className="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-24">
        <h1 className="text-5xl font-medium tracking-tight sm:text-6xl">Company News</h1>
        <p className="mt-5 text-lg text-zinc-600">Announcements and updates from MergeVista.</p>
        <article className="mt-12 rounded-xl border border-zinc-200 p-6 sm:p-9">
          <time dateTime={date} className="text-sm text-zinc-600">{dateLabel}</time>
          <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
            <Link href={path} className="hover:text-[#1559a6]">{title}</Link>
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-zinc-600">{summary}</p>
          <Link href={path} className="mt-6 inline-block font-medium text-[#1559a6]">
            Read the pilot announcement →
          </Link>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
