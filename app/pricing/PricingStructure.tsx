import { Plus } from "lucide-react";
import { marketingType as typeScale } from "../lib/marketingTypography";

const components = [
  {
    kind: "platform",
    title: "Annual platform subscription",
    note: "Workspace stays available between deals",
  },
  {
    kind: "transaction",
    title: "Transaction execution fee",
    note: "Per active deal · AI allowance included",
  },
  {
    kind: "implementation",
    title: "Platform implementation & enablement",
    note: "One-time per customer",
  },
  {
    kind: "optional",
    title: "Services & integrations",
    note: "Optional · quoted separately",
  },
] as const;

type ComponentKind = (typeof components)[number]["kind"];

function BillingPattern({ kind }: { kind: ComponentKind }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-14 shrink-0 sm:w-24"
    >
      {kind === "platform" && (
        <>
          <rect x="4" y="10" width="88" height="12" rx="6" fill="currentColor" fillOpacity=".18" stroke="none" />
          <path d="M10 16h76" />
          <circle cx="12" cy="16" r="3" fill="currentColor" />
          <circle cx="48" cy="16" r="3" fill="currentColor" />
          <circle cx="84" cy="16" r="3" fill="currentColor" />
        </>
      )}
      {kind === "transaction" && (
        <>
          <path d="M3 24h90" opacity=".35" />
          <rect x="6" y="12" width="20" height="8" rx="2" fill="currentColor" fillOpacity=".14" />
          <rect x="35" y="12" width="31" height="8" rx="2" fill="currentColor" fillOpacity=".14" />
          <rect x="75" y="12" width="15" height="8" rx="2" fill="currentColor" fillOpacity=".14" />
        </>
      )}
      {kind === "implementation" && (
        <>
          <path d="M27 16h61" strokeDasharray="3 5" opacity=".5" />
          <circle cx="16" cy="16" r="10" fill="currentColor" fillOpacity=".12" />
          <path d="m12 16 3 3 5-6" />
        </>
      )}
      {kind === "optional" && (
        <>
          <path d="M4 16h29m31 0h28" strokeDasharray="3 5" opacity=".45" />
          <rect x="37" y="5" width="22" height="22" rx="5" strokeDasharray="3 3" />
          <path d="M44 16h8m-4-4v8" />
        </>
      )}
    </svg>
  );
}

export default function PricingStructure() {
  return (
    <section aria-labelledby="pricing-breakdown" className="rounded-xl border border-zinc-200 bg-white p-3 shadow-[0_7px_24px_rgba(7,27,66,.06)] sm:p-4">
      <h2 id="pricing-breakdown" className={`mb-3 px-1 text-zinc-950 ${typeScale.groupLabel}`}>How pricing works</h2>
      <ul className="grid gap-2">
        {components.map(({ kind, title, note }) => {
          const foundation = kind === "platform";
          const optional = kind === "optional";
          return (
            <li key={kind} className={
              foundation
                ? "flex items-center justify-between gap-2 rounded-lg bg-[#071b42] px-3 py-3 text-blue-200 sm:px-4"
                : optional
                  ? "mt-1 flex items-center justify-between gap-2 rounded-lg border border-dashed border-blue-200 bg-[#f4f8fe] px-3 py-2.5 text-[#1559a6] sm:px-4"
                  : "relative ml-3 flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-white py-2.5 pl-4 pr-3 text-[#1559a6] sm:ml-4 sm:pl-5 sm:pr-4"
            }>
              {!foundation && !optional && (
                <span aria-hidden="true" className="absolute -left-2.5 top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-full border border-blue-200 bg-[#eef4fd]">
                  <Plus className="size-3" />
                </span>
              )}
              <div className="min-w-0">
                <h3 className={`leading-snug ${typeScale.detailTitle} ${foundation ? "text-white" : "text-zinc-950"}`}>{title}</h3>
                <p className={`mt-0.5 leading-snug ${typeScale.caption} ${foundation ? "text-blue-100" : "text-zinc-600"}`}>{note}</p>
              </div>
              <BillingPattern kind={kind} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
