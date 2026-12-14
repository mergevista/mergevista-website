import Link from "next/link";
import { Check, Play } from "lucide-react";
import BookDemoForm from "./BookDemoForm";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "Book an M&A Execution Software Demo | MergeVista",
  "Book a tailored MergeVista walkthrough for your integration, carve-out, Day 1, or TSA exit. See how the platform connects plans, workstreams, and evidence.",
  "/book-a-demo",
);
const outcomes = [
  "See how workstreams and inventories stay connected.",
  "Explore integration, separation, and TSA execution.",
  "Discuss your Day 1, stabilization, or exit priorities.",
];
export default function Page() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <SiteHeader />
      <div className="mx-auto grid max-w-[1232px] items-start gap-6 px-5 py-9 sm:py-12 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-7 lg:px-8 lg:py-16">
        <header className="min-w-0 lg:col-start-1 lg:row-start-1 lg:pt-3">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>See MergeVista in action</p>
          <h1 className={`mt-3 ${typeScale.heroTitle}`}>Book a demo</h1>
          <p className={`mt-3 max-w-lg text-zinc-600 ${typeScale.lead}`}>
            Tell us what you’re working on. We’ll tailor the walkthrough to your deal and the work you need to get done.
          </p>
        </header>

        <section aria-labelledby="demo-request-heading" className="min-w-0 rounded-xl border border-zinc-200 bg-[#f5f8fc] p-4 sm:p-7 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:p-8">
          <BookDemoForm />
        </section>

        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <section aria-labelledby="demo-outcomes" className="border-t border-zinc-200 pt-5">
            <h2 id="demo-outcomes" className={`leading-snug tracking-tight ${typeScale.featureTitle}`}>What we’ll cover</h2>
            <ul className={`mt-3 space-y-2.5 text-zinc-700 ${typeScale.detail}`}>
              {outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2.5">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#1559a6]" />
                  {outcome}
                </li>
              ))}
            </ul>
          </section>
          <div className="mt-6 border-t border-zinc-200 pt-4">
            <Link href="/product-demo" className={`inline-flex min-h-9 items-center gap-2 text-[#1559a6] underline-offset-4 hover:underline ${typeScale.link}`}>
              <Play aria-hidden="true" className="size-3.5 fill-current" /> Watch the 2-minute overview
            </Link>
            <p className={`mt-2 text-zinc-600 ${typeScale.detail}`}>
              Prefer email?{" "}
              <a href="mailto:hello@mergevista.com" className="break-words font-medium text-[#1559a6] underline-offset-4 hover:underline">hello@mergevista.com</a>
            </p>
          </div>
        </div>
      </div>
      <SiteFooter bordered />
    </main>
  );
}
