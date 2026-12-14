import {
  ArrowDown, CalendarDays, ClipboardCheck, FileText, Flag, GitPullRequest,
  Layers, ListChecks, Network, UserRound, Waypoints,
} from "lucide-react";

const inputs = [
  { label: "Deal inventories", icon: Layers },
  { label: "Contracts & licenses", icon: FileText },
  { label: "TSA obligations", icon: ListChecks },
  { label: "Workstream plans", icon: CalendarDays },
];

const outputs = [
  { label: "Owners & milestones", icon: UserRound },
  { label: "Risks & actions", icon: Flag },
  { label: "Dependencies & decisions", icon: Waypoints },
  { label: "Readiness evidence", icon: ClipboardCheck },
];

function RecordGroup({ title, records }: { title: string; records: typeof inputs }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">{title}</p>
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-1">
        {records.map(({ label, icon: Icon }) => (
          <li key={label} className="flex min-h-11 min-w-0 items-center gap-2 rounded-md border border-zinc-200 bg-white px-2.5 py-2 text-xs font-medium leading-snug text-zinc-800 sm:text-sm">
            <Icon aria-hidden="true" className="size-4 shrink-0 text-[#1559a6]" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Connector({ fanOut = false }: { fanOut?: boolean }) {
  return (
    <>
      <ArrowDown aria-hidden="true" className="mx-auto my-2.5 size-4 text-[#1559a6] md:hidden" />
      <svg
        aria-hidden="true"
        className="mt-5 hidden h-[200px] w-full text-[#729bc8] md:block"
        viewBox="0 0 80 200"
        preserveAspectRatio="none"
        fill="none"
      >
        <g transform={fanOut ? "translate(80 0) scale(-1 1)" : undefined}>
          {[22, 74, 126, 178].map((y) => (
            <path key={y} d={`M0 ${y} C42 ${y} 38 100 80 100`} stroke="currentColor" vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      </svg>
    </>
  );
}

export default function PlatformMap() {
  return (
    <figure className="mt-6 rounded-xl border border-zinc-200 bg-[#f0f5fb] px-4 py-4 sm:px-6 sm:py-5">
      <figcaption className="mb-4 flex items-center gap-2 text-xs font-semibold text-[#1559a6] sm:mb-5">
        <GitPullRequest aria-hidden="true" className="size-4 shrink-0" />
        How the workspace connects the deal
      </figcaption>
      <div className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(1.75rem,.26fr)_minmax(0,1.16fr)_minmax(1.75rem,.26fr)_minmax(0,1fr)] md:items-center">
        <RecordGroup title="What comes in" records={inputs} />
        <Connector />
        <div className="relative isolate overflow-hidden rounded-lg bg-[#071b42] px-4 py-4 text-white sm:px-5 md:mt-5 md:py-8">
          <Network aria-hidden="true" className="pointer-events-none absolute -right-4 -top-5 -z-10 size-36 rotate-12 text-blue-300/15 md:size-40" strokeWidth={0.8} />
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-200">MergeVista</p>
          <p className="mt-1 text-lg font-medium tracking-tight sm:text-xl">One deal workspace</p>
          <p className="mt-1 text-xs leading-5 text-blue-100">A shared record for buyer and seller teams.</p>
        </div>
        <Connector fanOut />
        <RecordGroup title="What teams manage" records={outputs} />
      </div>
    </figure>
  );
}
