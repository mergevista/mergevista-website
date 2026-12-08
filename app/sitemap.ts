import type { MetadataRoute } from "next";
import { brand, canonicalUrl } from "./lib/brand";
import { useCases } from "./use-cases/data";
import { capabilityAreas } from "./capabilities/data";
import { solutions } from "./solutions/data";
import { aiCapabilities } from "./ai-capabilities/data";
import { pilotAnnouncement } from "./news/pilot-announcement";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: canonicalUrl("/news"), lastModified: new Date(pilotAnnouncement.date), changeFrequency: "monthly", priority: 0.7 },
    { url: canonicalUrl(pilotAnnouncement.path), lastModified: new Date(pilotAnnouncement.date), changeFrequency: "yearly", priority: 0.7 },
    {
      url: brand.websiteUrl,
      lastModified: new Date("2026-11-16"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: canonicalUrl("/book-a-demo"),
      lastModified: new Date("2026-11-16"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: canonicalUrl("/guided-trial"),
      lastModified: new Date("2026-09-29"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/contact"),
      lastModified: new Date("2026-11-16"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl(brand.legalPaths.privacy),
      lastModified: new Date("2026-11-16"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: canonicalUrl(brand.legalPaths.security),
      lastModified: new Date("2026-11-16"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/about"),
      lastModified: new Date("2026-11-16"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/platform"),
      lastModified: new Date("2026-08-28"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: canonicalUrl("/functional-workstreams"),
      lastModified: new Date("2026-11-14"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: canonicalUrl("/product-demo"),
      lastModified: new Date("2026-10-29"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...capabilityAreas.map(({ slug }) => ({
      url: canonicalUrl(`/capabilities/${slug}`),
      lastModified: new Date("2026-09-29"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: canonicalUrl("/solutions"),
      lastModified: new Date("2026-08-28"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: canonicalUrl("/services"),
      lastModified: new Date("2026-11-09"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: canonicalUrl("/pricing"),
      lastModified: new Date("2026-11-10"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...solutions.map(({ slug }) => ({
      url: canonicalUrl(`/solutions/${slug}`),
      lastModified: new Date("2026-10-04"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: canonicalUrl("/use-cases"),
      lastModified: new Date("2026-09-22"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...useCases.map(({ slug }) => ({
      url: canonicalUrl(`/use-cases/${slug}`),
      lastModified: new Date("2026-09-22"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: canonicalUrl("/ai-capabilities"),
      lastModified: new Date("2026-08-28"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...aiCapabilities.map(({ slug }) => ({
      url: canonicalUrl(`/ai-capabilities/${slug}`),
      lastModified: new Date("2026-10-04"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: canonicalUrl("/insights"),
      lastModified: new Date("2026-11-21"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: canonicalUrl("/insights/who-fixes-the-laptop-after-tsa-exit"),
      lastModified: new Date("2026-12-05"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/business-does-not-pause-for-cutover"),
      lastModified: new Date("2026-11-21"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/separation-plan-assumes-sme-capacity-does-not-exist"),
      lastModified: new Date("2026-11-11"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/application-not-separation-boundary-interface-is"),
      lastModified: new Date("2026-11-04"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/exception-list-real-separation-plan"),
      lastModified: new Date("2026-10-26"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/tsa-exit-not-cost-exit"),
      lastModified: new Date("2026-10-16"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/application-move-license-may-not"),
      lastModified: new Date("2026-10-07"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/data-separation-not-database-extract"),
      lastModified: new Date("2026-09-30"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/technology-ready-for-diligence"),
      lastModified: new Date("2026-09-23"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/where-ai-belongs-in-it-ma"),
      lastModified: new Date("2026-09-17"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/migration-wave-readiness"),
      lastModified: new Date("2026-09-11"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/application-disposition-separation-strategy-execution"),
      lastModified: new Date("2026-09-07"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/day-1-is-not-independence"),
      lastModified: new Date("2026-09-02"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/complete-it-ma-lifecycle"),
      lastModified: new Date("2026-08-27"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/why-day-1-readiness-fails"),
      lastModified: new Date("2026-08-20"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/evidence-based-tsa-exit"),
      lastModified: new Date("2026-08-13"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl("/insights/hidden-cost-disconnected-it-inventories"),
      lastModified: new Date("2026-08-06"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: canonicalUrl(brand.legalPaths.terms),
      lastModified: new Date("2026-11-16"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: canonicalUrl(brand.legalPaths.support),
      lastModified: new Date("2026-11-16"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
