import Link from "next/link";
import styles from "./related-insights.module.css";

const articles = [
  {
    slug: "who-fixes-the-laptop-after-tsa-exit",
    category: "TSA exit readiness",
    title: "Who Fixes the Laptop After TSA Exit?",
  },
  {
    slug: "business-does-not-pause-for-cutover",
    category: "Cutover readiness",
    title: "The Business Does Not Pause for Cutover",
  },
  {
    slug: "separation-plan-assumes-sme-capacity-does-not-exist",
    category: "Program capacity",
    title: "The Separation Plan Assumes SME Capacity That Does Not Exist",
  },
  {
    slug: "application-not-separation-boundary-interface-is",
    category: "Application dependencies",
    title: "The Application Is Not the Separation Boundary. The Interface Is.",
  },
  {
    slug: "exception-list-real-separation-plan",
    category: "Separation execution",
    title: "The Exception List Is the Real Separation Plan",
  },
  {
    slug: "tsa-exit-not-cost-exit",
    category: "Stranded IT costs",
    title: "TSA Exit Is Not Cost Exit",
  },
  {
    slug: "application-move-license-may-not",
    category: "Software licensing",
    title: "The Application Can Move. The License May Not.",
  },
  {
    slug: "data-separation-not-database-extract",
    category: "Data separation",
    title: "Data Separation Is Not a Database Extract",
  },
  {
    slug: "technology-ready-for-diligence",
    category: "Seller readiness",
    title:
      "Your Company Is Ready to Sell. Is Your Technology Ready for Diligence?",
  },
  {
    slug: "where-ai-belongs-in-it-ma",
    category: "AI in IT M&A",
    title: "Where AI Actually Belongs in IT M&A",
  },
  {
    slug: "migration-wave-readiness",
    category: "Migration readiness",
    title: "Everything Is Green—So Why Isn’t the Migration Wave Ready?",
  },
  {
    slug: "application-disposition-separation-strategy-execution",
    category: "Application strategy",
    title:
      "Application Disposition: Where Separation Strategy Becomes Execution",
  },
  {
    slug: "day-1-is-not-independence",
    category: "TSA exit",
    title: "Day 1 Is Not Independence: What Happens After Legal Close?",
  },
  {
    slug: "complete-it-ma-lifecycle",
    category: "Operating model",
    title: "The Complete IT M&A Lifecycle",
  },
  {
    slug: "why-day-1-readiness-fails",
    category: "Day 1 readiness",
    title: "Why Day 1 Readiness Fails Despite Detailed Project Plans",
  },
  {
    slug: "evidence-based-tsa-exit",
    category: "TSA exit",
    title: "From TSA Tracking to Evidence-Based TSA Exit",
  },
  {
    slug: "hidden-cost-disconnected-it-inventories",
    category: "Connected inventories",
    title: "The Hidden Cost of Disconnected IT Inventories",
  },
];

const recommendations: Record<string, string[]> = {
  "who-fixes-the-laptop-after-tsa-exit": [
    "evidence-based-tsa-exit",
    "exception-list-real-separation-plan",
    "business-does-not-pause-for-cutover",
  ],
  "business-does-not-pause-for-cutover": [
    "migration-wave-readiness",
    "why-day-1-readiness-fails",
    "exception-list-real-separation-plan",
  ],
  "separation-plan-assumes-sme-capacity-does-not-exist": [
    "business-does-not-pause-for-cutover",
    "why-day-1-readiness-fails",
    "hidden-cost-disconnected-it-inventories",
  ],
  "application-not-separation-boundary-interface-is": [
    "migration-wave-readiness",
    "application-disposition-separation-strategy-execution",
    "exception-list-real-separation-plan",
  ],
  "exception-list-real-separation-plan": [
    "migration-wave-readiness",
    "why-day-1-readiness-fails",
    "hidden-cost-disconnected-it-inventories",
  ],
  "tsa-exit-not-cost-exit": [
    "application-move-license-may-not",
    "evidence-based-tsa-exit",
    "day-1-is-not-independence",
  ],
  "application-move-license-may-not": [
    "tsa-exit-not-cost-exit",
    "application-disposition-separation-strategy-execution",
    "evidence-based-tsa-exit",
  ],
  "data-separation-not-database-extract": [
    "application-move-license-may-not",
    "application-disposition-separation-strategy-execution",
    "migration-wave-readiness",
  ],
  "technology-ready-for-diligence": [
    "hidden-cost-disconnected-it-inventories",
    "where-ai-belongs-in-it-ma",
    "complete-it-ma-lifecycle",
  ],
  "where-ai-belongs-in-it-ma": [
    "application-disposition-separation-strategy-execution",
    "hidden-cost-disconnected-it-inventories",
    "migration-wave-readiness",
  ],
  "migration-wave-readiness": [
    "exception-list-real-separation-plan",
    "why-day-1-readiness-fails",
    "application-disposition-separation-strategy-execution",
  ],
  "application-disposition-separation-strategy-execution": [
    "application-move-license-may-not",
    "data-separation-not-database-extract",
    "migration-wave-readiness",
  ],
  "day-1-is-not-independence": [
    "evidence-based-tsa-exit",
    "why-day-1-readiness-fails",
    "complete-it-ma-lifecycle",
  ],
  "complete-it-ma-lifecycle": [
    "why-day-1-readiness-fails",
    "application-disposition-separation-strategy-execution",
    "evidence-based-tsa-exit",
  ],
  "why-day-1-readiness-fails": [
    "exception-list-real-separation-plan",
    "migration-wave-readiness",
    "day-1-is-not-independence",
  ],
  "evidence-based-tsa-exit": [
    "tsa-exit-not-cost-exit",
    "application-move-license-may-not",
    "day-1-is-not-independence",
  ],
  "hidden-cost-disconnected-it-inventories": [
    "application-disposition-separation-strategy-execution",
    "why-day-1-readiness-fails",
    "migration-wave-readiness",
  ],
};

type Props = {
  current: string;
  productHref?: "/platform" | "/solutions" | "/ai-capabilities" | "/solutions/tsa-management-exit";
  productLabel?: string;
};

export default function RelatedInsights({
  current,
  productHref = "/platform",
  productLabel = "Explore the MergeVista platform",
}: Props) {
  const related = (recommendations[current] ?? [])
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article): article is (typeof articles)[number] =>
      Boolean(article),
    );

  return (
    <section
      className={styles.section}
      aria-labelledby="related-insights-title"
    >
      <div className={styles.heading}>
        <div>
          <small>CONTINUE EXPLORING</small>
          <h2 id="related-insights-title">Related insights</h2>
        </div>
        <Link href={productHref}>
          {productLabel} <span>→</span>
        </Link>
      </div>
      <div className={styles.grid}>
        {related.map((article) => (
          <Link
            href={`/insights/${article.slug}`}
            className={styles.card}
            key={article.slug}
          >
            <small>{article.category}</small>
            <h3>{article.title}</h3>
            <span>Read insight →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
