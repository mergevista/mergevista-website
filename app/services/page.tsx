import Link from "next/link";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { Button } from "../components/poc/button";
import { brand, canonicalUrl, talkToTeamHref } from "../lib/brand";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata(
  "M&A Integration, Separation & TSA Services | MergeVista",
  "Get practitioner support for M&A integrations, carve-outs, Day 1 and TSA exit. Choose transaction launch, execution support, managed transitions, or expert advisory.",
  "/services",
);

const packages = [
  {
    id: "transaction-launch",
    number: "01",
    title: "Transaction Launch",
    shortLabel: "Set up the deal",
    tagline: "Establish the transaction foundation.",
    bestFor: "Teams starting an acquisition, divestiture, or carve-out that need to organize the technology scope and stand up their workspace.",
    outcome: "An approved technology baseline and a configured MergeVista workspace, with owners and workflows in place.",
    points: [
      "Set up the transaction workspace and access",
      "Build and validate the initial inventory",
      "Map contracts, licenses, and dependencies",
      "Set up ownership, reviews, and approvals",
      "Establish initial risks, decisions, and reporting",
      "Review and approve the baseline",
    ],
  },
  {
    id: "execution-support",
    number: "02",
    title: "Execution Support",
    shortLabel: "Add capacity",
    tagline: "Keep the transaction moving.",
    bestFor: "Teams leading their own transition that need more capacity for data upkeep, coordination, governance, and reporting.",
    outcome: "Current data, clear ownership, and reliable reporting without adding another tracker to maintain.",
    points: [
      "Maintain inventories and dependencies",
      "Coordinate updates across workstreams",
      "Manage changes, exceptions, and decisions",
      "Track risks, issues, and readiness",
      "Maintain leadership reports and dashboards",
      "Keep TSA service and exit status current",
    ],
  },
  {
    id: "managed-transition",
    number: "03",
    title: "Managed Technology Transition",
    shortLabel: "Bring in a lead",
    tagline: "Lead the technology transition through critical milestones.",
    bestFor: "Organizations that need experienced technology leadership for integration, separation, migration, Day 1, or TSA exit.",
    outcome: "A technology transition led against agreed milestones, with readiness decisions and handoffs tracked in MergeVista.",
    points: [
      "Lead technology workstreams",
      "Plan integration or separation",
      "Manage Day 1 operating readiness",
      "Govern migration waves and cutovers",
      "Mobilize TSA services and manage exit",
      "Report to leadership and manage escalations",
    ],
  },
] as const;

const advisoryLink = {
  id: "specialist-advisory",
  number: "04",
  title: "Expert Advisory",
  shortLabel: "Get specialist advice",
} as const;

const advisory = [
  "IT due diligence",
  "Standalone cost and synergy analysis",
  "Technology operating-model design",
  "Integration and separation strategy",
  "TSA strategy and service definition",
  "Complex program leadership",
];

const engagement = [
  {
    title: "Agree on the outcome.",
    body: "Define the scope, milestones, and who owns which decisions.",
  },
  {
    title: "Work in MergeVista.",
    body: "Set up the workspace and baseline, then support the agreed work with your team.",
  },
  {
    title: "Hand over the work.",
    body: "Your team keeps the workspace, records, and decision history so it can continue independently.",
  },
];

const commercial = [
  ["Fixed-fee package", "For a defined launch scope or other agreed deliverables."],
  ["Monthly support", "For ongoing data, reporting, governance, or PMO capacity."],
  ["Milestone-based engagement", "For Day 1, migration waves, integration, separation, or TSA exit."],
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Platform-Enabled M&A Transition Services",
  description:
    "Platform-enabled services for transaction launch, execution support, Day 1, migration, separation, integration and TSA exit.",
  url: canonicalUrl("/services"),
  provider: { "@id": `${brand.websiteUrl}/#organization` },
  areaServed: "Worldwide",
  serviceType: "M&A integration, separation and TSA execution services",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "MergeVista platform-enabled services",
    itemListElement: [
      ...packages.map(({ id, title, tagline }) => ({ id, title, description: tagline })),
      {
        id: advisoryLink.id,
        title: advisoryLink.title,
        description: "Specialist advice on due diligence, standalone costs, operating models, integration, separation and TSA strategy.",
      },
    ].map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: canonicalUrl(`/services#${service.id}`),
      },
    })),
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />

      <section className="bg-[#071b42] text-white" aria-labelledby="services-heading">
        <div className="mx-auto max-w-[1232px] px-5 pt-14 sm:pt-18 lg:px-8 lg:pt-24">
          <p className={`text-blue-200 ${typeScale.eyebrow}`}>Platform-enabled services</p>
          <h1 id="services-heading" className={`mt-5 max-w-[20ch] text-balance ${typeScale.heroTitle}`}>
            M&amp;A expertise, from planning to execution.
          </h1>
          <p className={`mt-5 max-w-2xl text-blue-100 ${typeScale.lead}`}>
            Bring in experienced practitioners to advise on technology decisions, set up your deal, add capacity to your team, or lead the technology transition. Your plans, evidence, and decisions stay in MergeVista.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button asChild size="lg" variant="inverse">
              <Link href={talkToTeamHref}>Discuss your transaction <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Link href="#service-options" className={`inline-flex min-h-11 items-center gap-2 text-blue-100 underline decoration-blue-300 underline-offset-4 hover:text-white ${typeScale.link}`}>
              Compare support options <ArrowDown aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <nav aria-label="Jump to a service" className="mt-10 border-t border-blue-200/25 lg:mt-14">
            <ul className="grid gap-px bg-blue-200/25 sm:grid-cols-2 lg:grid-cols-4">
              {[...packages, advisoryLink].map(({ id, number, title, shortLabel }) => (
                <li key={id} className="min-w-0 bg-[#071b42]">
                  <Link href={`#${id}`} className="flex h-full min-h-16 items-center gap-3 px-1 py-3 text-sm text-white hover:bg-blue-100/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-200 sm:px-4 xl:px-5">
                    <span aria-hidden="true" className="font-mono text-xs text-blue-200">{number}</span>
                    <span>
                      <span className="block font-semibold">{title}</span>
                      <span className="mt-0.5 block text-xs text-blue-200">{shortLabel}</span>
                    </span>
                    <ArrowDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-blue-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section id="service-options" aria-labelledby="service-options-heading" className="scroll-mt-24">
        <div className="mx-auto max-w-[1232px] px-5 py-12 lg:px-8 lg:py-16">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Ways to engage</p>
          <h2 id="service-options-heading" className={`mt-3 text-balance ${typeScale.sectionTitle} leading-tight`}>
            Choose where you need support.
          </h2>
          <p className={`mt-3 max-w-2xl text-zinc-600 ${typeScale.body}`}>Services are optional and scoped separately from the software. Your team keeps the transaction record in MergeVista.</p>

          <div className="mt-7 border-y border-zinc-200">
            {packages.map(({ id, number, title, bestFor, outcome, points }) => (
              <article key={id} id={id} aria-labelledby={`${id}-heading`} className="grid scroll-mt-24 gap-5 border-b border-zinc-200 py-6 last:border-b-0 md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-14 lg:py-7">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3">
                  <span aria-hidden="true" className="font-mono text-xs font-semibold text-[#1559a6]">{number}</span>
                  <div>
                    <h3 id={`${id}-heading`} className={`leading-tight tracking-[-0.035em] ${typeScale.featureTitle}`}>{title}</h3>
                    <p className={`mt-2 max-w-sm text-zinc-600 ${typeScale.body}`}>{bestFor}</p>
                  </div>
                </div>
                <div className="min-w-0 md:pl-0">
                  <div className="rounded-lg bg-blue-50 px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1559a6]">What you get</p>
                    <p className="mt-1 text-sm font-medium leading-6 text-[#071b42]">{outcome}</p>
                  </div>
                  <details className="group mt-2">
                    <summary className={`flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-md px-1 text-[#1559a6] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1559a6] [&::-webkit-details-marker]:hidden ${typeScale.link}`}>
                      What’s included
                      <ChevronDown aria-hidden="true" className="size-4 shrink-0 motion-safe:transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className={`list-disc space-y-1 pb-1 pl-5 text-zinc-600 marker:text-[#1559a6] sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-1 sm:space-y-0 ${typeScale.detail}`}>
                      {points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id={advisoryLink.id} aria-labelledby="advisory-heading" className="scroll-mt-24 border-y border-blue-100 bg-blue-50">
        <div className="mx-auto grid max-w-[1232px] gap-6 px-5 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center lg:gap-14 lg:px-8 lg:py-12">
          <div>
            <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>{advisoryLink.title}</p>
            <h2 id="advisory-heading" className={`mt-3 max-w-lg text-balance ${typeScale.sectionTitle} leading-tight`}>
              A specialist for the decision in front of you.
            </h2>
            <p className={`mt-3 max-w-lg text-zinc-700 ${typeScale.body}`}>Scope a focused advisory engagement when you need deeper strategic or technical expertise.</p>
          </div>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-blue-200 pt-4 text-sm font-medium leading-6 text-[#071b42] sm:grid-cols-2">
            {advisory.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="service-engagement-heading">
        <div className="mx-auto max-w-[1232px] px-5 py-12 lg:px-8 lg:py-16">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>How engagements work</p>
          <h2 id="service-engagement-heading" className={`mt-3 text-balance ${typeScale.sectionTitle} leading-tight`}>
            From agreed scope to a clear handover.
          </h2>
          <ol className="mt-6 grid gap-y-5 md:grid-cols-3 md:gap-x-8">
            {engagement.map(({ title, body }, index) => (
              <li key={title} className="grid grid-cols-[auto_1fr] gap-x-3 border-t border-zinc-200 pt-3.5">
                <span aria-hidden="true" className="font-mono text-xs font-semibold leading-6 text-[#1559a6]">0{index + 1}</span>
                <div>
                  <h3 className={`tracking-[-0.015em] ${typeScale.detailTitle}`}>{title}</h3>
                  <p className={`mt-1 text-zinc-600 ${typeScale.detail}`}>{body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5">
            <h3 className={`${typeScale.groupLabel}`}>Commercial options</h3>
            <dl className="mt-3 grid gap-3 md:grid-cols-3 md:gap-6">
              {commercial.map(([term, description]) => (
                <div key={term}>
                  <dt className="text-sm font-medium text-[#1559a6]">{term}</dt>
                  <dd className={`mt-0.5 text-zinc-600 ${typeScale.detail}`}>{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-[#fcfcfc]" aria-labelledby="services-next-step-heading">
        <div className="mx-auto flex max-w-[1232px] flex-col gap-5 px-5 py-10 md:flex-row md:items-center md:justify-between lg:px-8 lg:py-12">
          <div>
            <h2 id="services-next-step-heading" className={`${typeScale.sectionTitle} leading-tight`}>What support would help your deal?</h2>
            <p className={`mt-2 max-w-xl text-zinc-600 ${typeScale.body}`}>Tell us about your transition, your internal team, and the milestone you’re working toward.</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Button asChild size="lg"><Link href={talkToTeamHref}>Discuss your transaction <ArrowRight aria-hidden="true" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/platform">Explore the platform</Link></Button>
          </div>
        </div>
      </section>
      <SiteFooter bordered />
    </main>
  );
}
