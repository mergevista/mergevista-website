import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Download } from "lucide-react";
import JsonLd from "../../components/JsonLd";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import { Button } from "../../components/poc/button";
import { brand, canonicalUrl, talkToTeamHref } from "../../lib/brand";
import { marketingType as typeScale } from "../../lib/marketingTypography";
import { pageMetadata } from "../../lib/seo";
import { acquisitionPlaybook as playbook } from "../playbook";

export const metadata = pageMetadata(
  "Acquisition Migration Playbook: Day 1 to TSA Exit | MergeVista",
  "Download a free M&A acquisition migration playbook with reusable checklists for Day 1, wave and cutover readiness, and TSA exit.",
  playbook.path,
);

const checklistPreview = [
  "Critical business services can run",
  "Employees can work and receive pay",
  "Finance can control cash and report",
  "An authorized owner has accepted any remaining risks",
];

export default function AcquisitionMigrationPlaybookPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <SiteHeader />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: brand.websiteUrl },
          { "@type": "ListItem", position: 2, name: "Insights", item: canonicalUrl("/insights") },
          { "@type": "ListItem", position: 3, name: playbook.title, item: canonicalUrl(playbook.path) },
        ],
      }} />

      <section aria-labelledby="playbook-title" className="mx-auto max-w-[1232px] px-5 pb-10 pt-6 sm:pb-14 sm:pt-8 lg:px-8">
        <Link href="/insights" className={`inline-flex min-h-11 items-center gap-2 rounded-sm text-[#1559a6] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1559a6] ${typeScale.link}`}>
          <ArrowLeft aria-hidden="true" className="size-4" /> Back to Insights
        </Link>
        <div className="mt-4 grid items-center gap-8 sm:mt-5 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>MergeVista Playbook</p>
            <h1 id="playbook-title" className={`mt-3 max-w-[15ch] ${typeScale.heroTitle}`}>{playbook.title}</h1>
            <p className={`mt-4 max-w-xl text-zinc-600 ${typeScale.lead}`}>
              From Day 1 readiness to TSA exit. A working guide for acquisition leaders, functional owners, and technology teams.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Button asChild size="lg">
                <a href={playbook.pdf} download>
                  <Download aria-hidden="true" /> Download the free PDF
                </a>
              </Button>
              <p className={`text-zinc-600 ${typeScale.detail}`}>{playbook.pageCount} pages · No email required</p>
            </div>
          </div>
          <div className="relative isolate grid place-items-center overflow-hidden rounded-xl border border-[#d9e5f2] bg-[#edf3fb] py-6 sm:py-8">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,#fff_0%,transparent_68%)]" />
            <Image src={playbook.cover} alt="" width={650} height={840} sizes="(min-width: 768px) 224px, 168px" preload className="h-auto w-[168px] rounded-sm shadow-[0_15px_35px_-12px_#15376470] md:w-[224px]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="inside-playbook" className="border-y border-zinc-200 bg-[#f7f9fc]">
        <div className="mx-auto grid max-w-[1232px] gap-7 px-5 py-10 md:grid-cols-2 lg:gap-14 lg:px-8 lg:py-12">
          <div>
            <h2 id="inside-playbook" className={`leading-tight ${typeScale.sectionTitle}`}>What’s inside</h2>
            <ul className="mt-4 space-y-3">
              {[
                ["A six-phase acquisition roadmap", "From setting the deal scope to stabilizing operations and verifying benefits."],
                ["Three interactive readiness checklists", "Review the evidence for Day 1, wave and cutover readiness, and TSA exit."],
                ["A wave-planning worksheet and decision-pack template", "Record dependencies, who owns each decision, and what evidence is still missing."],
              ].map(([title, description]) => (
                <li key={title}>
                  <p className={typeScale.detailTitle}>{title}</p>
                  <p className={`text-zinc-600 ${typeScale.detail}`}>{description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[#d9e5f2] bg-white p-5 sm:p-6">
            <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Checklist preview · Page 6</p>
            <h3 className={`mt-2 ${typeScale.featureTitle}`}>Day 1 readiness</h3>
            <ul className="mt-2 divide-y divide-zinc-200">
              {checklistPreview.map((check) => (
                <li key={check} className={`flex items-start gap-2.5 py-2.5 text-zinc-700 ${typeScale.detail}`}>
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#1559a6]" /> {check}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="playbook-discussion" className="mx-auto max-w-[1232px] px-5 py-9 lg:px-8 lg:py-11">
        <h2 id="playbook-discussion" className={typeScale.featureTitle}>Have a question about an upcoming acquisition?</h2>
        <Link href={talkToTeamHref} className={`mt-1 inline-flex min-h-11 items-center gap-2 rounded-sm text-[#1559a6] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1559a6] ${typeScale.link}`}>
          Talk to our team <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>
      <SiteFooter bordered />
    </main>
  );
}
