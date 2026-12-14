import Image from "next/image";
import { marketingType as typeScale } from "../lib/marketingTypography";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const uses = [
  ["Contracts & licenses", "Identify consent requirements, renewal dates, and license rights with the source clause attached."],
  ["TSA extraction & service mapping", "Turn service schedules into proposed records for teams to verify and assign."],
  ["Inventory reconciliation", "Match products and entitlements to inventory and flag coverage gaps for review."],
] as const;

export default function PlatformAiCapabilities() {
  return (
    <section id="ai-capabilities" aria-labelledby="platform-ai-heading" className="mt-9 grid scroll-mt-24 gap-6 border-t border-zinc-200 pt-8 lg:mt-11 lg:grid-cols-2 lg:items-start lg:gap-12">
      <div>
        <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>AI capabilities</p>
        <h3 id="platform-ai-heading" className={`mt-2 text-balance leading-tight tracking-[-0.04em] ${typeScale.featureTitle}`}>
          AI that shows its sources.
        </h3>
        <p className={`mt-2 max-w-lg text-zinc-600 ${typeScale.body}`}>
          MergeVista proposes findings from agreements and inventories. Your team reviews the evidence before those findings become part of the transaction record.
        </p>
        <ul className="mt-4 space-y-3">
          {uses.map(([title, description]) => (
            <li key={title} className={`${typeScale.detail}`}>
              <h4 className="inline font-semibold">{title}.</h4>{" "}
              <p className="inline text-zinc-600">{description}</p>
            </li>
          ))}
        </ul>
        <Link href="/security" className={`mt-4 inline-flex items-center gap-2 text-[#1559a6] hover:underline ${typeScale.link}`}>
          Security &amp; Trust <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <figure className="min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-zinc-200 bg-[#fcfcfc] px-4 py-2.5 sm:px-5">
          <span className="text-sm font-semibold">Contracts &amp; Licenses</span>
          <span className="text-xs text-zinc-600">Illustrative sample data</span>
        </figcaption>
        <Image
          src="/product/redesign-contracts-licenses-landing.png"
          width={1920}
          height={990}
          sizes="(min-width: 1232px) 560px, (min-width: 1024px) 46vw, 94vw"
          alt="MergeVista Contracts and Licenses workspace showing a contract library, an AI-suggested contract item, its inventory coverage, and reviewer controls."
          className="h-auto w-full"
        />
      </figure>
    </section>
  );
}
