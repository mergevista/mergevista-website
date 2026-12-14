import Link from "next/link";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { Button } from "../components/poc/button";
import { brand, canonicalUrl } from "../lib/brand";
import { pageMetadata } from "../lib/seo";
import PricingStructure from "./PricingStructure";

export const metadata = pageMetadata(
  "M&A Execution Platform Pricing: Per Deal | MergeVista",
  "Understand MergeVista pricing: annual platform access, a fee per deal rather than per seat, one-time setup, and optional M&A transition services.",
  "/pricing",
);

const discussPricing = "mailto:hello@mergevista.com?subject=MergeVista%20pricing%20inquiry";

const examples = [
  {
    title: "Single-site carve-out",
    scope: [
      ["Footprint", "One site and a defined set of systems"],
      ["TSA requirements", "One transitional service to replace"],
      ["Migration", "One planned cutover"],
    ],
  },
  {
    title: "Multi-country separation",
    scope: [
      ["Footprint", "Teams, sites, and systems across several countries"],
      ["TSA requirements", "Multiple services with different exit dependencies"],
      ["Migration", "Phased cutovers across sites"],
    ],
  },
] as const;

const faqs = [
  [
    "What stays available between deals?",
    "With an active annual subscription, your workspace, inventories, decisions, approvals, and transaction history remain available. You can reuse workflows, playbooks, and reporting for the next deal.",
  ],
  [
    "Is setup charged for every transaction?",
    "No. Platform implementation & enablement is one-time per customer. It covers environment setup, governance, workflows, and initial user training. New deals carry their own transaction execution fee. Transaction Launch services are optional and separately scoped if you need hands-on setup for a particular deal.",
  ],
  [
    "Is AI usage included?",
    "Yes. Each transaction includes an AI allowance sized to its scope for extraction, analysis, and assistance. You can add capacity if document volume or analysis needs are higher.",
  ],
  [
    "Are services and integrations included?",
    "No. Practitioner services are optional and quoted separately. Enterprise integrations such as SSO and identity-provider setup, APIs, third-party connections, and custom data migration are scoped according to your requirements.",
  ],
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  name: "MergeVista pricing structure",
  url: canonicalUrl("/pricing"),
  description:
    "How MergeVista combines an annual platform subscription with transaction execution pricing, one-time customer implementation and optional services.",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
  publisher: { "@id": `${brand.websiteUrl}/#organization` },
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />

      <section aria-labelledby="pricing-heading" className="border-b border-zinc-200 bg-[#f5f7fa]">
        <div className="mx-auto grid max-w-[1232px] gap-8 px-5 py-12 sm:py-14 lg:grid-cols-[minmax(0,.91fr)_minmax(0,1.09fr)] lg:items-center lg:gap-12 lg:px-8 lg:py-20">
          <div>
            <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>MergeVista pricing</p>
            <h1 id="pricing-heading" className={`mt-4 text-balance ${typeScale.heroTitle}`}>
              Pricing by transaction, <span className="text-[#1559a6] lg:block">not by seat.</span>
            </h1>
            <p className={`mt-5 max-w-[46ch] text-zinc-600 ${typeScale.lead}`}>
              Keep one workspace between deals. Add capacity for each transaction based on what your team needs to execute.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Button asChild size="lg">
                <a href={discussPricing}>Discuss pricing <ArrowRight aria-hidden="true" /></a>
              </Button>
              <Link href="#quote-factors" className={`inline-flex min-h-11 items-center gap-2 text-[#1559a6] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1559a6] ${typeScale.link}`}>
                What shapes a quote? <ArrowDown aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>

          <PricingStructure />
        </div>
      </section>

      <section id="quote-factors" aria-labelledby="quote-heading" className="scroll-mt-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1232px] px-5 py-12 lg:px-8 lg:py-16">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>What shapes a quote</p>
          <h2 id="quote-heading" className={`mt-3 text-balance ${typeScale.sectionTitle} leading-tight`}>
            Same pricing model. Different deal scope.
          </h2>
          <p className={`mt-3 max-w-3xl text-zinc-600 ${typeScale.body}`}>
            Deal value gives us context. We scope the quote around the transaction structure, the teams and systems affected, where they operate, and what’s needed for migration and TSA exit.
          </p>
          <div className="mt-6 grid overflow-hidden rounded-xl border border-zinc-200 sm:grid-cols-2 sm:divide-x sm:divide-zinc-200">
            {examples.map(({ title, scope }) => (
              <div key={title} className="min-w-0 border-b border-zinc-200 last:border-b-0 sm:border-b-0">
                <h3 className={`border-b border-zinc-200 bg-[#f5f7fa] px-4 py-3 text-[#071b42] sm:px-5 ${typeScale.detailTitle}`}>{title}</h3>
                <dl className="divide-y divide-zinc-200 px-4 sm:px-5">
                  {scope.map(([driver, description]) => (
                    <div key={driver} className="grid gap-x-4 gap-y-0.5 py-2.5 text-sm leading-5 sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)]">
                      <dt className="font-medium text-zinc-950">{driver}</dt>
                      <dd className="text-zinc-600">{description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className={`mt-3 leading-5 text-zinc-600 ${typeScale.caption}`}>Illustrative examples, not fixed packages. Support and integration needs are scoped for your deal.</p>
        </div>
      </section>

      <section aria-labelledby="pricing-faq-heading">
        <div className="mx-auto grid max-w-[1232px] gap-6 px-5 py-12 md:grid-cols-[minmax(0,.64fr)_minmax(0,1.36fr)] lg:gap-12 lg:px-8 lg:py-16">
          <div>
            <h2 id="pricing-faq-heading" className={`${typeScale.sectionTitle} leading-tight`}>Pricing questions</h2>
            <p className={`mt-3 max-w-xs text-zinc-600 ${typeScale.body}`}>Advisory and execution support are scoped separately from the platform.</p>
            <Link href="/services" className={`mt-2 inline-flex min-h-10 items-center gap-2 text-[#1559a6] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1559a6] ${typeScale.link}`}>
              Explore Services <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="divide-y divide-zinc-200 border-y border-zinc-200">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group">
                <summary className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-zinc-950 hover:text-[#1559a6] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1559a6] [&::-webkit-details-marker]:hidden ${typeScale.detailTitle}`}>
                  {question}
                  <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#1559a6] motion-safe:transition-transform group-open:rotate-180" />
                </summary>
                <p className={`max-w-2xl pb-4 pr-6 text-zinc-600 ${typeScale.detail}`}>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-next-step" className="bg-[#071b42] text-white">
        <div className="mx-auto flex max-w-[1232px] flex-col gap-5 px-5 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-8 lg:py-11">
          <div>
            <h2 id="pricing-next-step" className={`text-balance ${typeScale.sectionTitle} leading-tight`}>Have a transaction in mind?</h2>
            <p className={`mt-2 max-w-xl text-blue-100 ${typeScale.body}`}>Tell us the deal type and the milestone you’re working toward. We’ll help you scope the platform and any support you need.</p>
          </div>
          <div className="shrink-0">
            <Button asChild variant="inverse" size="lg">
              <a href={discussPricing}>Discuss pricing <ArrowRight aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </section>
      <SiteFooter bordered />
    </main>
  );
}
