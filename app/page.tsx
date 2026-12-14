import Image from "next/image";
import { marketingType as typeScale } from "./lib/marketingTypography";
import Link from "next/link";
import { ArrowRight, Check, Play, Sparkles } from "lucide-react";
import FragmentationSlideshow from "./components/FragmentationSlideshow";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import DemoVideoCard from "./components/DemoVideoCard";
import { Badge } from "./components/poc/badge";
import { Button } from "./components/poc/button";
import { Card } from "./components/poc/card";
import { talkToTeamHref } from "./lib/brand";

const valueOpportunities = [
  { metric: "30–50%", label: "less coordination effort", detail: "Give teams a shared view of status, dependencies, and owners." },
  { metric: "20–40%", label: "less avoidable rework", detail: "Keep changes and approvals tied to the agreed baseline." },
  { metric: "10–15%", label: "faster execution timelines", detail: "Carry the same data and decisions into the next phase of work." },
  { metric: "1–3 months", label: "potential earlier TSA exit", detail: "Find service exit blockers while teams still have time to act." },
];

const transactionPaths = [
  {
    title: "Carve-Out, Separation & Day 1",
    detail: "Define what transfers, coordinate seller and buyer workstreams, and verify that critical operations are ready for Day 1.",
    href: "/platform#separation-day-one",
  },
  {
    title: "Integration, Migration & TSA Exit",
    detail: "Bring acquired operations into the target environment, coordinate migration, and verify exit readiness for any transitional services.",
    href: "/platform#integration",
  },
];

function ProductFrame({
  src,
  alt,
  label,
  priority = false,
}: {
  src: string;
  alt: string;
  label: string;
  priority?: boolean;
}) {
  return (
    <Card data-motion="hero-visual" className="overflow-hidden shadow-[0_18px_48px_rgba(24,24,27,0.08)]">
      <div className="flex h-9 items-center border-b border-zinc-800 bg-zinc-950 px-3.5 text-white">
        <div className="flex gap-1.5">
          <i className="size-1.5 rounded-full bg-red-400" />
          <i className="size-1.5 rounded-full bg-amber-300" />
          <i className="size-1.5 rounded-full bg-emerald-400" />
        </div>
        <span className="ml-3 text-[9px] tracking-wide text-zinc-400">
          LIVE PRODUCT VIEW
        </span>
        <Badge className="ml-auto border-zinc-700 bg-zinc-900 text-zinc-300">
          {label}
        </Badge>
      </div>
      <Image
        src={src}
        alt={alt}
        width={1672}
        height={941}
        priority={priority}
        className="h-auto w-full"
        sizes="(max-width:900px) 94vw,54vw"
      />
    </Card>
  );
}

export default function MarketingHome() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <SiteHeader />
      <aside aria-label="Company announcement" className="border-b border-blue-100 bg-blue-50 px-5 py-3 text-center text-sm text-zinc-800">
        Early customer pilots are open ahead of our January 2027 launch.{" "}
        <Link href="/news/early-customer-pilot-program" className="inline-block font-semibold text-[#1559a6] underline underline-offset-4">
          Learn about the pilot →
        </Link>
      </aside>
      <section className="relative overflow-hidden border-b border-zinc-200 bg-[#fcfcfc]">
        <div className="relative mx-auto grid max-w-[1560px] gap-14 px-5 py-20 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:px-8 lg:py-28 xl:grid-cols-[minmax(33rem,0.82fr)_minmax(0,1.18fr)]">
          <div data-motion="hero-copy">
            <Badge className="gap-2 bg-white">
              <Sparkles className="size-3.5 text-[#1559a6]" />
              M&amp;A integration, separation and TSA execution
            </Badge>
            <h1 className={`mt-6 ${typeScale.heroTitle}`}>
              Your next M&amp;A transition{" "}
              <span className="font-normal text-[#1559a6]">
                lives here.
              </span>
            </h1>
            <p className={`mt-5 max-w-[620px] text-zinc-600 ${typeScale.lead}`}>
              MergeVista is an AI-powered M&amp;A execution platform that helps
              functional and technology teams run integrations, separations,
              and TSA exits in one workspace.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-2.5 gap-y-3">
              <Button asChild size="lg" className="px-4 lg:px-3 2xl:px-5">
                <Link href="/book-a-demo">
                  Book a demo
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="px-4 lg:px-3 2xl:px-5">
                <Link href={talkToTeamHref}>Talk to our team</Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="px-2">
                <Link href="#product-demo">
                  <Play className="fill-current" />
                  Watch the 2-minute demo
                </Link>
              </Button>
            </div>
            <div className={`mt-7 flex flex-wrap gap-6 text-zinc-500 ${typeScale.caption}`}>
              {[
                "Deal-ready operating model",
                "Unlimited collaboration",
                "Evidence-backed AI",
              ].map((x) => (
                <span key={x} className="flex items-center gap-2">
                  <Check className="size-3.5 text-[#1559a6]" />
                  {x}
                </span>
              ))}
            </div>
          </div>
          <div className="relative lg:-mr-20">
            <ProductFrame
              src="/product/redesign-deal-execution-dashboard-landing.png"
              alt="MergeVista Avenlor deal dashboard showing execution progress, planned versus actual activity, workstream progress and site readiness"
              label="ILLUSTRATIVE SAMPLE DATA"
              priority
            />
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200">
        <div className="mx-auto max-w-[1560px] px-5 py-7 lg:px-8">
          <p className="text-center text-[10px] font-semibold tracking-[0.17em] text-zinc-400">
            PURPOSE-BUILT FOR COMPLEX ACQUISITIONS AND DIVESTITURES
          </p>
          <div className="mt-6 grid divide-y divide-zinc-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {[
              "Buyer + seller collaboration",
              "End-to-end traceability",
              "Enterprise controls",
              "Human-governed AI",
            ].map((x) => (
              <div
                key={x}
                className="px-5 py-3 text-center text-xs font-semibold text-zinc-700"
              >
                {x}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="disconnected-work" aria-labelledby="disconnected-work-heading" className="scroll-mt-24 bg-[#0a1931] text-white">
        <div className="mx-auto grid max-w-[1560px] gap-8 px-5 py-14 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <p className={`text-blue-200 ${typeScale.eyebrow}`}>The problem</p>
            <h2 id="disconnected-work-heading" className={`mt-3 leading-tight ${typeScale.sectionTitle}`}>
              When the plan and the evidence live apart.
            </h2>
            <div className="mt-5 border-l-2 border-amber-200/70 pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-100">What’s at stake</p>
              <p className="mt-1.5 max-w-[40ch] text-base leading-7 text-slate-100 sm:text-lg">Day 1 disruptions. Extra months of TSA costs. A longer wait for the deal to deliver value.</p>
            </div>
          </div>
          <div className="min-w-0">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-200">How teams work today</p>
            <FragmentationSlideshow />
          </div>
        </div>
      </section>

      <section id="product-demo" aria-labelledby="product-demo-heading" className="scroll-mt-24 border-b border-zinc-200">
        <div className="mx-auto grid max-w-[1560px] gap-10 px-5 py-14 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:px-8 lg:py-20">
          <div className="@container">
            <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>The solution</p>
            <h2 id="product-demo-heading" className={`mt-3 leading-tight [&>span]:whitespace-nowrap [&>span]:[font-size:min(1em,7.45cqi)] ${typeScale.sectionTitle}`}>
              <span className="block">One trusted baseline.</span>{" "}
              <span className="block">Aligned workstreams.</span>{" "}
              <span className="block text-[#1559a6]">Decisions backed by evidence.</span>
            </h2>
            <p className={`mt-4 max-w-xl text-zinc-600 ${typeScale.body}`}>
              MergeVista connects workstream plans, inventories, contracts, TSA obligations, risks, issues, decisions, and owners to the evidence teams need for Day 1 and TSA exit.
            </p>
          </div>
          <div>
            <DemoVideoCard />
            <Link className={`mt-3 inline-block text-[#1559a6] hover:underline ${typeScale.link}`} href="/product-demo">Open the shareable demo page</Link>
          </div>
        </div>
      </section>

      <section id="outcomes" className="scroll-mt-24 border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-[1560px] px-5 py-14 lg:px-8 lg:py-20">
          <h2 className={`max-w-3xl leading-tight ${typeScale.sectionTitle}`}>
            Protect transaction value while improving execution economics.
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {valueOpportunities.map(({ metric, label, detail }) => (
              <Card key={label} className="bg-white p-5 lg:p-6">
                <p className="text-3xl font-medium tracking-tight text-[#1559a6] lg:text-4xl">{metric}</p>
                <h3 className={`mt-2 ${typeScale.detailTitle}`}>{label}</h3>
                <p className={`mt-2 text-zinc-600 ${typeScale.detail}`}>{detail}</p>
              </Card>
            ))}
          </div>
          <p className={`mt-4 text-zinc-600 ${typeScale.detail}`}>
            Illustrative estimates. Actual results vary with transaction scope, data quality, TSA exposure, and execution capacity.
          </p>
        </div>
      </section>

      <section className="border-b border-zinc-200">
        <div className="mx-auto max-w-[1560px] px-5 py-14 lg:px-8 lg:py-20">
          <h2 className={`${typeScale.sectionTitle}`}>Where does MergeVista fit in your deal?</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {transactionPaths.map(({ title, detail, href }) => (
              <Card key={href} className="flex flex-col items-start gap-3 p-6 lg:p-8">
                <h3 className={`${typeScale.featureTitle}`}>{title}</h3>
                <p className={`max-w-xl flex-1 text-zinc-600 ${typeScale.body}`}>{detail}</p>
                <Link href={href} className={`text-[#1559a6] hover:underline ${typeScale.link}`} aria-label={`Explore ${title} on the Platform page`}>Explore on Platform</Link>
              </Card>
            ))}
          </div>
          <div id="who-its-for" className="mt-8 scroll-mt-24 border-t border-zinc-200 pt-6">
            <h3 className={`text-[#1559a6] ${typeScale.groupLabel}`}>Who it’s for</h3>
            <div className="mt-4 grid gap-5 md:grid-cols-2 md:gap-8">
              <div>
                <h4 className={`${typeScale.detailTitle}`}>Enterprise M&amp;A teams</h4>
                <p className={`mt-1 max-w-xl text-zinc-600 ${typeScale.detail}`}>
                  Coordinate functional and technology teams across acquisitions and carve-outs, from Day 1 planning through stabilization.
                </p>
              </div>
              <div>
                <h4 className={`${typeScale.detailTitle}`}>Private equity firms &amp; portfolio companies</h4>
                <p className={`mt-1 max-w-xl text-zinc-600 ${typeScale.detail}`}>
                  Give operating partners visibility into readiness and risk while portfolio teams manage plans, owners, and decisions across platform acquisitions and add-on integrations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="next-transition" className="scroll-mt-24 bg-[#071b42] text-white">
        <div className="mx-auto grid max-w-[1560px] items-center gap-7 px-5 py-14 lg:grid-cols-[1fr_auto] lg:px-8 lg:py-16">
          <div>
            <h2 className={`${typeScale.sectionTitle}`}>Let’s talk about your next transition.</h2>
            <p className={`mt-3 max-w-2xl text-blue-100 ${typeScale.body}`}>Use MergeVista with your own team or bring in experienced practitioners for focused execution support.</p>
            <p className={`mt-4 text-blue-100 ${typeScale.detail}`}>
              <Link href="/about#leadership" className="underline decoration-blue-300 underline-offset-4 hover:text-white">
                Built by practitioners who’ve led complex integrations and separations.
              </Link>
            </p>
            <Link href="/security" className="mt-4 inline-block text-sm text-blue-200 underline underline-offset-4">Security &amp; Trust</Link>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-white text-[#071b42] hover:bg-blue-100"><Link href="/book-a-demo">Book a demo</Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white hover:text-[#071b42]"><Link href="/services">Explore Services</Link></Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
