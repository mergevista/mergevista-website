import { articleMetadata } from "../../lib/seo";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import ArticleStructuredData from "../ArticleStructuredData";
import EditorialArticle, { EditorialArticleCta } from "../EditorialArticle";
import RelatedInsights from "../RelatedInsights";
import styles from "./article.module.css";

const title = "The Complete IT M&A Lifecycle";
const description = "A practical IT M&A lifecycle connecting discovery, separation, Day 1 readiness, TSA operations, migration, stabilization and evidence-based TSA exit.";
const path = "/insights/complete-it-ma-lifecycle";

const socialImage = "/insights/social-lifecycle.png";
const imageAlt = "Connected IT M&A lifecycle spanning two organizations";

const published = "2026-08-27";

export const metadata = articleMetadata({
  title,
  seoTitle: `${title} | MergeVista Insights`,
  description,
  path,
  published,
  image: { url: socialImage, width: 1200, height: 630, alt: imageAlt },
});
const stages = [
  ["01", "Discovery", "Establish a trusted baseline across applications, infrastructure, sites, users, contracts and licenses."],
  ["02", "Assessment", "Expose dependencies, obligations, dispositions, TSA needs and execution risks."],
  ["03", "Separation", "Translate the baseline into governed separation work with visible ownership and readiness."],
  ["04", "Day 1", "Prove continuity for critical services, ownership transitions and operational controls."],
  ["05", "TSA operations", "Manage delivery, consumption, performance, cost, issues and exit criteria."],
  ["06", "Migration", "Coordinate buyer-led transitions while preserving dependencies and evidence."],
  ["07", "TSA exit", "Demonstrate that services can be retired without creating new operational risk."],
];

export default function ArticlePage(){return <main className="min-h-screen bg-white text-zinc-950"><ArticleStructuredData title={title} description={description} path={path} published={published} image={socialImage}/><SiteHeader/>
  <EditorialArticle
    slug="complete-it-ma-lifecycle"
    title={<>The complete IT M&amp;A lifecycle: From discovery to TSA exit</>}
    description={<>IT M&amp;A execution is not a collection of independent projects. It is one connected lifecycle in which early data, decisions and dependencies shape every outcome that follows.</>}
    date={<>August 27, 2026</>}
    takeaway={<p>The strongest transaction teams manage discovery, separation, Day 1, TSA operations, migration and exit as one evidence-connected system of execution—not as a sequence of disconnected workplans.</p>}
  ><p className="article-lead">A successful IT transaction must preserve business continuity while systems, contracts, people, services and accountability move between organizations. That requires a lifecycle view from the first inventory through the final exit decision.</p><h2>One lifecycle, seven connected stages</h2><p>Each stage produces information and decisions needed by the next. When those connections are lost, teams spend valuable time reconciling spreadsheets, rediscovering dependencies and debating which status is trustworthy.</p><div className={styles.stageList}>{stages.map(([n,title,text])=><section key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></section>)}</div><h2>The handoffs are where execution risk concentrates</h2><p>Most transaction risk does not sit within a single workstream. It sits between teams, companies and milestones: an application depends on infrastructure; a contract requires consent; a TSA service cannot exit until a buyer migration is complete.</p><blockquote>Execution improves when every handoff carries forward its source data, decision history, accountable owner and required evidence.</blockquote><h2>Build the operating model before the pressure peaks</h2><p>Day 1 and TSA exit are not dates that teams can prepare for at the last minute. They are cumulative outcomes. A connected baseline, explicit ownership and evidence-based readiness make those outcomes governable long before the deadline arrives.</p></EditorialArticle>
  <RelatedInsights layout="editorial" current="complete-it-ma-lifecycle" productHref="/platform" />
  <EditorialArticleCta eyebrow={<>PUT THE FRAMEWORK INTO PRACTICE</>} title={<>Run the complete journey with clarity and control.</>}/>
  <SiteFooter bordered/></main>}
