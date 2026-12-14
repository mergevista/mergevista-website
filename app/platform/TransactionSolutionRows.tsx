"use client";

import { useState, useSyncExternalStore } from "react";
import { ArrowDown, ChevronDown, ClipboardCheck, FileText, GitBranch } from "lucide-react";
import { marketingType as typeScale } from "../lib/marketingTypography";

const phases = ["Prepare", "Day 1", "Transition", "TSA exit"] as const;
const recordIcons = [FileText, GitBranch, ClipboardCheck] as const;

const solutions = [
  {
    id: "integration",
    title: "Integration",
    timing: "From preparation through post-close transition.",
    span: "1 / 4",
    bar: "bg-[#1559a6]",
    summary: "Bring acquired operations into the target environment with a shared plan for milestones, ownership, and dependencies.",
    example: {
      question: "Can the acquired sites move onto the buyer’s ERP?",
      records: [
        ["Cutover plan", "Assign owners for the data load, access setup, and rollback. Tie their tasks to one go-live milestone."],
        ["Linked dependencies", "Finance can reconcile balances only after the final data load. Keep that dependency visible to both teams."],
        ["Go-live evidence", "Attach the balance reconciliation, user access test, and rollback rehearsal results to the cutover review."],
      ],
      decision: "Approve the cutover with Finance and IT sign-off, or defer the wave and record what still needs to pass.",
    },
  },
  {
    id: "separation-day-one",
    title: "Separation & Day 1",
    timing: "From preparation through Day 1.",
    span: "1 / 3",
    bar: "bg-[#071b42]",
    summary: "Define what transfers, coordinate buyer and seller responsibilities, and verify that critical operations can continue at close.",
    example: {
      question: "Can the new entity pay its suppliers on Day 1?",
      records: [
        ["Transfer scope", "Confirm which suppliers, contracts, and open invoices move to the new entity."],
        ["Buyer–seller handoff", "Procurement validates supplier records, Treasury confirms funding, and Accounts Payable owns the first payment run."],
        ["Day 1 evidence", "Link the approved invoice list and payment test to the readiness milestone. Assign an owner to any exception."],
      ],
      decision: "Confirm payments can continue at close, or approve a temporary workaround with an accountable owner.",
    },
  },
  {
    id: "tsa-management-exit",
    title: "TSA Management & Exit",
    timing: "From Day 1 through transition and TSA exit.",
    span: "2 / 5",
    bar: "bg-[#467aaf]",
    summary: "Track transitional services, costs, and notice obligations alongside migration milestones and exit evidence.",
    example: {
      question: "Can the buyer exit seller-hosted document management?",
      records: [
        ["TSA service record", "Track the covered repositories, monthly fee, notice deadline, and agreed exit criteria."],
        ["Migration dependencies", "Link file transfer, access configuration, and records retention checks to the target exit date."],
        ["Exit evidence", "Reconcile what migrated, test buyer access, and attach the service owner’s acceptance to the exit record."],
      ],
      decision: "Give notice when the exit criteria are met, or weigh the cost of an extension against the remaining blockers.",
    },
  },
] as const;

type SolutionId = (typeof solutions)[number]["id"];

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

function getHash() {
  return window.location.hash;
}

function getServerHash() {
  return "";
}

export default function TransactionSolutionRows() {
  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
  const [selection, setSelection] = useState<{ hash: string; id: SolutionId | null } | null>(null);
  const linkedSolution = solutions.find(({ id }) => `#${id}` === hash)?.id ?? null;
  const openId = selection?.hash === hash ? selection.id : linkedSolution;

  return (
    <div id="deal-timeline" className="mt-9 scroll-mt-24">
      <h3 id="deal-timeline-heading" className={`tracking-tight ${typeScale.featureTitle}`}>Transaction solutions</h3>
      <p className={`mt-1 text-zinc-600 ${typeScale.detail}`}>The paths can overlap, and timing varies by deal. Select a path to see how a team would use MergeVista.</p>
      <nav aria-labelledby="deal-timeline-heading" className="mt-4 rounded-xl border border-zinc-200 bg-[#f4f7fb] p-3 sm:p-4">
        <div aria-hidden="true" className="grid items-center sm:grid-cols-[minmax(12rem,1fr)_3fr] sm:gap-4">
          <span className="hidden pl-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 sm:block">Illustrative deal timeline</span>
          <div className="grid grid-cols-4 text-center text-[11px] font-semibold leading-tight text-zinc-600 sm:text-xs">
            {phases.map((phase) => (
              <span key={phase} className={`px-0.5 py-1.5 ${phase === "Day 1" ? "rounded-t bg-blue-100 text-[#071b42]" : ""}`}>{phase}</span>
            ))}
          </div>
        </div>
        <ul className="divide-y divide-zinc-200 border-t border-zinc-200">
          {solutions.map(({ id, title, timing, span, bar }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  setSelection({ hash: `#${id}`, id });
                }}
                className="group grid min-h-11 items-center gap-1 rounded-sm py-1.5 focus-visible:outline-2 focus-visible:outline-[#1559a6] sm:grid-cols-[minmax(12rem,1fr)_3fr] sm:gap-4 sm:py-0"
              >
                <span className={`flex items-center justify-between gap-2 px-1 text-[#1559a6] group-hover:underline sm:px-2 ${typeScale.link}`}>
                  {title}
                  <ArrowDown aria-hidden="true" className="size-3.5 shrink-0" />
                </span>
                <span className="sr-only">{timing}</span>
                <span aria-hidden="true" className="grid h-4 grid-cols-4 items-center sm:h-11">
                  {phases.map((phase, index) => (
                    <span
                      key={phase}
                      className={`row-start-1 h-full border-l border-zinc-200/80 last:border-r ${phase === "Day 1" ? "bg-blue-100/65" : ""}`}
                      style={{ gridColumn: index + 1 }}
                    />
                  ))}
                  <span
                    className={`z-10 row-start-1 mx-0.5 h-1.5 rounded-full ${bar} group-hover:ring-2 group-hover:ring-blue-300 group-hover:ring-offset-1 sm:mx-1 sm:h-2`}
                    style={{ gridColumn: span }}
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
        {solutions.map(({ id, title, summary, example }) => {
          const isOpen = openId === id;
          const headingId = `${id}-toggle`;
          const panelId = `${id}-summary`;

          return (
            <div key={id} id={id} className="scroll-mt-24">
              <h4>
                <button
                  id={headingId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setSelection({ hash, id: isOpen ? null : id })}
                  className={`flex min-h-12 w-full items-center justify-between gap-3 py-3 text-left text-[#1559a6] hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1559a6] ${typeScale.link}`}
                >
                  {title}
                  <ChevronDown aria-hidden="true" className={`size-4 shrink-0 motion-safe:transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
              </h4>
              <div id={panelId} aria-labelledby={headingId} hidden={!isOpen} className={`pb-4 text-zinc-700 ${typeScale.detail}`}>
                <p className="max-w-3xl">{summary}</p>
                <div className="mt-3 rounded-xl border border-zinc-200 bg-[#f4f7fb] p-4 sm:p-5">
                  <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Example deal scenario</p>
                  <h5 className={`mt-1 leading-snug tracking-tight text-zinc-950 ${typeScale.featureTitle}`}>{example.question}</h5>
                  <dl aria-label="Connected records in MergeVista" className="mt-4 grid gap-2 sm:grid-cols-3 sm:gap-3">
                    {example.records.map(([label, detail], index) => {
                      const Icon = recordIcons[index];
                      return (
                        <div key={label} className="min-w-0 rounded-lg border border-zinc-200 bg-white p-3">
                          <dt className={`flex items-center gap-2 leading-snug text-zinc-950 ${typeScale.detailTitle}`}>
                            {Icon && <Icon aria-hidden="true" className="size-4 shrink-0 text-[#1559a6]" />}
                            {label}
                          </dt>
                          <dd className="mt-1.5 leading-5 text-zinc-700">{detail}</dd>
                        </div>
                      );
                    })}
                  </dl>
                  <div className="mt-3 rounded-lg bg-[#071b42] px-3.5 py-2.5 text-white sm:flex sm:items-baseline sm:gap-4 sm:px-4">
                    <p className={`shrink-0 text-blue-200 ${typeScale.eyebrow}`}>Decision this supports</p>
                    <p className="mt-0.5 leading-5 sm:mt-0">{example.decision}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
