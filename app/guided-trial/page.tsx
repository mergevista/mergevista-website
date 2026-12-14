import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GuidedTrialForm from "./GuidedTrialForm";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "Guided Trial for M&A Execution Software | MergeVista",
  "Apply for a guided MergeVista trial. Explore an integration, separation, or TSA exit in a dedicated workspace with a simulated deal and no live data required.",
  "/guided-trial",
);
const steps = [
  [
    "Apply",
    "Tell us what you’d like to evaluate and when.",
  ],
  [
    "Meet with our team",
    "Discuss your priorities in a 20–30-minute conversation and demo.",
  ],
  [
    "Get a trial workspace",
    "If it’s a fit, we’ll set up a dedicated workspace with a realistic, simulated deal.",
  ],
  [
    "Work through the scenario",
    "Try representative tasks with onboarding support over 14–30 days.",
  ],
];
export default function Page() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <SiteHeader />
      <div className="bg-[#f5f8fc]">
        <div className="mx-auto max-w-[1232px] px-5 py-9 sm:py-12 lg:px-8 lg:py-16">
          <header className="mb-7 border-b border-zinc-200 pb-6 lg:mb-9 lg:pb-8">
            <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Evaluate MergeVista</p>
            <h1 className={`mt-3 ${typeScale.heroTitle}`}>Request a guided trial.</h1>
            <p className={`mt-3 max-w-[65ch] text-zinc-600 ${typeScale.lead}`}>
              Try MergeVista with a realistic M&amp;A scenario and guidance from our team. You don’t need to share live deal data.
            </p>
            <p className={`mt-3 text-zinc-600 ${typeScale.detail}`}>
              Have an active or upcoming transaction?{" "}
              <Link href="/news/early-customer-pilot-program" className={`text-[#1559a6] underline underline-offset-4 ${typeScale.link}`}>
                Explore the early customer pilot
              </Link>
            </p>
          </header>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:gap-11">
            <section id="trial-application" aria-labelledby="trial-application-heading" className="min-w-0 scroll-mt-24 rounded-xl border border-zinc-200 bg-white p-4 sm:p-7 lg:p-8">
              <GuidedTrialForm />
            </section>
            <aside aria-labelledby="trial-steps-heading" className="min-w-0 border-t border-zinc-200 pt-6 lg:border-t-0 lg:pt-1">
              <h2 id="trial-steps-heading" className={`leading-snug tracking-tight ${typeScale.featureTitle}`}>What happens next</h2>
              <ol className="mt-4 space-y-0">
                {steps.map(([title, detail], i) => (
                  <li key={title} className="relative grid grid-cols-[2rem_minmax(0,1fr)] gap-3 pb-4 last:pb-0 before:absolute before:top-8 before:bottom-0 before:left-[15px] before:w-px before:bg-blue-200 last:before:hidden">
                    <span aria-hidden="true" className={`grid size-8 place-items-center rounded-full border border-blue-200 bg-white text-[#1559a6] ${typeScale.caption}`}>
                      0{i + 1}
                    </span>
                    <div className="pt-0.5">
                      <h3 className={typeScale.detailTitle}>{title}</h3>
                      <p className={`mt-1 text-zinc-600 ${typeScale.detail}`}>{detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-6 border-t border-zinc-200 pt-4">
                <h3 className={typeScale.detailTitle}>Prefer a walkthrough first?</h3>
                <Link href="/book-a-demo" className={`mt-1 inline-flex min-h-9 items-center gap-2 text-[#1559a6] underline-offset-4 hover:underline ${typeScale.link}`}>
                  Request a demo <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
      <SiteFooter bordered />
    </main>
  );
}
