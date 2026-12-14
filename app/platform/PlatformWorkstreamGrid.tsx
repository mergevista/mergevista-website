import WorkstreamIllustration from "./WorkstreamIllustration";
import { marketingType as typeScale } from "../lib/marketingTypography";
import WorkstreamMotion from "./WorkstreamMotion";
import styles from "./WorkstreamIllustration.module.css";

const workstreams = [
  {
    kind: "technology",
    name: "Technology",
    description: "Map application, infrastructure, data, and security dependencies through migration and TSA exit.",
  },
  {
    kind: "people",
    name: "People & HR",
    description: "Coordinate workforce transfers, payroll and benefits handoffs, and employee readiness.",
  },
  {
    kind: "finance",
    name: "Finance",
    description: "Keep treasury, controls, reporting, and financial close on track through the transition.",
  },
  {
    kind: "legal",
    name: "Legal & Compliance",
    description: "Track entity changes, consents, obligations, and regulatory actions.",
  },
  {
    kind: "safety",
    name: "Environment, Health & Safety",
    description: "Track permits, workplace safety checks, and environmental obligations at affected sites.",
  },
  {
    kind: "procurement",
    name: "Procurement & Suppliers",
    description: "Keep suppliers in place while managing sourcing decisions and contract transfers.",
  },
  {
    kind: "facilities",
    name: "Real Estate & Facilities",
    description: "Plan site transfers, access handoffs, workplace services, and facility cutovers.",
  },
  {
    kind: "operations",
    name: "Operations & Supply Chain",
    description: "Keep production, logistics, inventory, and customer delivery running through the deal.",
  },
  {
    kind: "change",
    name: "Communications & Change",
    description: "Coordinate stakeholder communications, training, and adoption across the transition.",
  },
] as const;

export default function PlatformWorkstreamGrid() {
  return (
    <WorkstreamMotion>
      <ul aria-label="Functional and technology workstreams" className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-7">
        {workstreams.map(({ kind, name, description }) => (
          <li key={kind} className={`min-w-0 ${styles.card}`}>
            <WorkstreamIllustration kind={kind} />
            <div className="pt-3">
              <h3 className={`leading-snug tracking-tight text-zinc-950 ${typeScale.detailTitle}`}>{name}</h3>
              <p className={`mt-1 text-zinc-600 ${typeScale.detail}`}>{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </WorkstreamMotion>
  );
}
