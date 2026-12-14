"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { marketingType as typeScale } from "../lib/marketingTypography";
import InsightCover from "./InsightCover";
import { insights, topics } from "./insightsData";
import type { Insight, InsightTopic } from "./insightsData";

function StoryMeta({ story }: { story: Insight }) {
  return (
    <p className={`text-zinc-600 ${typeScale.caption}`}>
      <time dateTime={story.isoDate}>{story.date}</time>
      <span aria-hidden="true"> · </span>
      {story.readTime}
    </p>
  );
}

export default function InsightsLibrary() {
  const [active, setActive] = useState<InsightTopic | "all">("all");
  const selectedTopic = topics.find(({ id }) => id === active);
  const featured = insights.filter((story) => story.featured);
  const visible = active === "all"
    ? insights.filter((story) => !story.featured)
    : insights.filter((story) => story.topics.includes(active));

  return (
    <div className="mx-auto max-w-[1232px] px-5 pb-12 lg:px-8 lg:pb-16">
      <div
        role="group"
        aria-label="Filter insights by topic"
        className="flex gap-1 overflow-x-auto border-b border-zinc-200 sm:flex-wrap"
      >
        {[{ id: "all", label: "All" } as const, ...topics].map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === id}
            aria-controls="latest"
            onClick={() => setActive(id)}
            className={`min-h-11 shrink-0 border-b-2 px-2.5 pt-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1559a6] sm:px-3 ${typeScale.link} ${active === id ? "border-[#1559a6] text-[#1559a6]" : "border-transparent text-zinc-600 hover:border-zinc-300 hover:text-zinc-950"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {active === "all" ? `Showing all ${insights.length} stories.` : `${visible.length} ${visible.length === 1 ? "story" : "stories"} in ${selectedTopic?.label}.`}
      </p>
      <div id="latest" className="scroll-mt-24">
        {active === "all" && (
          <section aria-labelledby="featured-stories" className="pt-7 lg:pt-9">
            <h2 id="featured-stories" className="sr-only">Featured stories</h2>
            <div className="grid gap-y-6 sm:grid-cols-3 sm:divide-x sm:divide-zinc-200">
              {featured.map((story) => (
                <article key={story.href} className="flex min-w-0 sm:px-3 sm:first:pl-0 sm:last:pr-0 lg:px-6">
                  <Link href={story.href} className="group flex min-w-0 flex-1 flex-col rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1559a6]">
                    <div className="overflow-hidden rounded-lg border border-zinc-200">
                      <InsightCover kind={story.cover} />
                    </div>
                    <p className={`mt-4 text-[#1559a6] ${typeScale.eyebrow}`}>{story.category}</p>
                    <h3 className={`mt-2 leading-snug tracking-tight text-zinc-950 underline-offset-4 group-hover:underline ${typeScale.featureTitle}`}>{story.title}</h3>
                    <p className={`mt-2 text-zinc-600 ${typeScale.detail}`}>{story.summary}</p>
                    <div className="mt-auto flex min-h-9 items-end justify-between gap-2 pt-3">
                      <StoryMeta story={story} />
                      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#1559a6] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="insight-list-heading" className={active === "all" ? "mt-12 lg:mt-16" : "mt-8"}>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="insight-list-heading" className={`leading-tight ${typeScale.sectionTitle}`}>{selectedTopic?.label ?? "Archive"}</h2>
            <p className={`text-zinc-600 ${typeScale.caption}`}>{visible.length} {visible.length === 1 ? "story" : "stories"}</p>
          </div>
          <ul className="divide-y divide-zinc-200 border-y border-zinc-200">
            {visible.map((story) => (
              <li key={story.href}>
                <Link href={story.href} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-3.5 hover:bg-[#f6f8fc] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1559a6] sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:px-2 lg:px-3">
                  <div className="min-w-0">
                    <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>{story.category}</p>
                    <h3 className={`mt-1 leading-snug underline-offset-4 group-hover:underline ${typeScale.detailTitle}`}>{story.title}</h3>
                    {active !== "all" && <p className={`mt-1 max-w-xl text-zinc-600 ${typeScale.detail}`}>{story.summary}</p>}
                  </div>
                  <div className="col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">
                    <StoryMeta story={story} />
                  </div>
                  <ArrowUpRight aria-hidden="true" className="col-start-2 row-start-1 size-4 text-[#1559a6] sm:col-start-3" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
