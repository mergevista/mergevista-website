import Link from "next/link";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { ArrowDown, ArrowRight, Play } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { Badge } from "../components/poc/badge";
import { Button } from "../components/poc/button";
import { pageMetadata } from "../lib/seo";
import TsaExitWalkthrough from "./TsaExitWalkthrough";
import TransactionSolutionRows from "./TransactionSolutionRows";
import PlatformAiCapabilities from "./PlatformAiCapabilities";
import PlatformMap from "./PlatformMap";
import PlatformOutcomeExplorer from "./PlatformOutcomeExplorer";
import PlatformWorkstreamGrid from "./PlatformWorkstreamGrid";

export const metadata = pageMetadata(
  "M&A Execution Software for Integration & Separation | MergeVista",
  "Connect buyer and seller workstreams, inventory, dependencies, and evidence in MergeVista. Track Day 1 readiness and TSA exit with AI-assisted review.",
  "/platform",
);

const coreCapabilities = [
  {
    title: "Baseline & governance",
    summary: "Import, validate, and approve a single baseline for operational and technology inventories.",
  },
  {
    title: "Dependency intelligence",
    summary: "Map dependencies across teams and sites, and link risks, decisions, and actions to affected records.",
  },
  {
    title: "Commercial intelligence",
    summary: "Use AI with human review to turn contracts and licenses into trackable obligations.",
  },
  {
    title: "Program orchestration",
    summary: "Coordinate buyer and seller plans, milestones, and owners in one workspace.",
  },
  {
    title: "TSA operations",
    summary: "Track TSA delivery, costs, obligations, and exit criteria for each service.",
  },
  {
    title: "Readiness & control",
    summary: "Verify Day 1 and TSA exit readiness with evidence and sign-off from accountable owners.",
  },
];

export default function PlatformPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <SiteHeader />
      <section className="relative isolate overflow-hidden bg-[#fcfcfc]">
        <div className="mx-auto max-w-[1560px] px-5 pb-10 pt-14 text-center sm:pb-12 sm:pt-20 lg:px-8">
          <Badge className="bg-white">The MergeVista platform</Badge>
          <h1 className={`mx-auto mt-5 max-w-[20ch] text-balance sm:max-w-[28ch] ${typeScale.heroTitle}`}>
            Know what’s ready.{" "}
            <span className="text-[#1559a6] sm:block">See what’s blocking the transition.</span>
          </h1>
          <p className={`mx-auto mt-5 max-w-2xl text-pretty text-zinc-600 ${typeScale.lead}`}>
            Connect functional and technology workstreams, inventories, dependencies, and decisions in one workspace for integration, separation, and TSA exit.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="#payroll-walkthrough">Explore the TSA exit scenario <ArrowDown aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/product-demo"><Play aria-hidden="true" /> Watch the 2-minute demo</Link>
            </Button>
          </div>
        </div>
        <div id="payroll-walkthrough" className="scroll-mt-24">
          <div className="mx-auto mb-4 flex max-w-[1232px] flex-wrap items-end justify-between gap-x-8 gap-y-2 px-5 lg:px-8">
            <div>
              <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Inside a carve-out</p>
              <h2 className={`mt-1 leading-tight ${typeScale.sectionTitle}`}>Can the buyer take over payroll?</h2>
            </div>
            <p className={`max-w-sm text-zinc-600 ${typeScale.body}`}>Follow payroll from Day 1 to the buyer’s first independent pay run. The walkthrough loops in view. Choose any stage to pause and explore.</p>
          </div>
          <div className="relative">
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-20 -z-10 bg-[#071b42] sm:top-24" />
            <div className="mx-auto max-w-[1232px] px-5 pb-10 lg:px-8 lg:pb-14">
              <TsaExitWalkthrough />
              <div className={`mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-blue-100 ${typeScale.detail}`}>
                <p>One workstream in focus. The same approach connects teams across the deal.</p>
                <Link href="#workstreams" className="inline-flex items-center gap-2 font-medium text-white underline decoration-blue-300 underline-offset-4 hover:text-blue-100">
                  Explore functional and technology workstreams <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="core-capabilities" aria-labelledby="core-capabilities-heading" className="scroll-mt-24 border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-[1232px] px-5 py-12 lg:px-8 lg:py-16">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Core capabilities</p>
          <h2 id="core-capabilities-heading" className={`mt-3 text-balance ${typeScale.sectionTitle} leading-tight`}>
            What MergeVista connects across the transition.
          </h2>
          <PlatformMap />
          <ul className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-6">
            {coreCapabilities.map(({ title, summary }) => (
              <li key={title} className="border-t border-zinc-200 pt-3">
                <h3 className={`tracking-[-0.015em] ${typeScale.detailTitle}`}>{title}</h3>
                <p className={`mt-1 text-zinc-600 ${typeScale.detail}`}>{summary}</p>
              </li>
            ))}
          </ul>
          <PlatformAiCapabilities />
        </div>
      </section>

      <section id="transaction-solutions" aria-labelledby="transaction-outcomes-heading" className="scroll-mt-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1232px] px-5 py-14 lg:px-8 lg:py-20">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Execution in practice</p>
          <h2 id="transaction-outcomes-heading" className={`mt-3 text-balance ${typeScale.sectionTitle} leading-tight`}>
            See what’s ready. Know what to do next.
          </h2>
          <PlatformOutcomeExplorer />
          <TransactionSolutionRows />
        </div>
      </section>

      <section id="workstreams" aria-labelledby="workstreams-heading" className="scroll-mt-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1232px] px-5 py-12 lg:px-8 lg:py-16">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Functional + technology workstreams</p>
          <h2 id="workstreams-heading" className={`mt-3 max-w-3xl text-balance ${typeScale.sectionTitle} leading-tight`}>
            Connect the teams that determine transaction readiness.
          </h2>
          <p className={`mt-3 max-w-2xl text-zinc-600 ${typeScale.body}`}>
            Each team manages its own plan while staying connected to the milestones and dependencies that affect the deal.
          </p>
          <PlatformWorkstreamGrid />
        </div>
      </section>

      <section className="bg-zinc-50">
        <div className="mx-auto grid max-w-[1232px] items-center gap-6 px-5 py-12 lg:grid-cols-[1fr_auto] lg:px-8 lg:py-16">
          <div>
            <h2 className={`${typeScale.sectionTitle} leading-tight`}>See what this looks like for your deal.</h2>
            <p className={`mt-2 max-w-xl text-zinc-600 ${typeScale.body}`}>Bring an integration, separation, or TSA exit priority and we’ll walk through how you could manage it in MergeVista.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/book-a-demo">Book a demo <ArrowRight aria-hidden="true" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/guided-trial">Explore guided trial</Link></Button>
          </div>
        </div>
      </section>
      <SiteFooter bordered />
    </main>
  );
}
