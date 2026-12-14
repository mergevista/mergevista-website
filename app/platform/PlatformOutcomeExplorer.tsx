"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowRight, Building2, CircleAlert, CircleCheck, Clock3, FileCheck,
  Layers, PanelTop, Pause, Play, Repeat2, UsersRound,
} from "lucide-react";
import styles from "./PlatformOutcomeExplorer.module.css";

const scenarioDuration = 4500;
const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function reducedMotion() {
  return window.matchMedia(motionQuery).matches;
}

function noReducedMotionOnServer() {
  return false;
}

const states = {
  ready: { label: "Verified", icon: CircleCheck, color: "bg-emerald-50 text-emerald-800" },
  blocked: { label: "Blocked", icon: CircleAlert, color: "bg-rose-50 text-rose-800" },
  review: { label: "In review", icon: Clock3, color: "bg-amber-50 text-amber-800" },
};

type Status = keyof typeof states;

const scenarios = [
  {
    id: "day-one",
    label: "Day 1 readiness",
    icon: Building2,
    record: "North distribution site",
    context: "Site readiness · DAY1-014",
    status: "blocked",
    rows: [
      { label: "Staff badge access", detail: "Facilities · Access roster approved", status: "ready" },
      { label: "Carrier handoff", detail: "Supply Chain · Routing confirmed", status: "ready" },
      { label: "Order routing test", detail: "IT Applications · Test results pending", status: "blocked" },
    ],
    decision: "Hold site sign-off until IT uploads a passing order routing test.",
    challenge: "Workstreams report status separately.",
    outcome: "Leaders can see what’s ready for Day 1 and what’s still blocked.",
  },
  {
    id: "baseline",
    label: "Deal baseline",
    icon: Layers,
    record: "Sites & systems inventory",
    context: "Approved baseline · INV-021",
    status: "ready",
    rows: [
      { label: "Site roster", detail: "Facilities · Site ownership confirmed", status: "ready" },
      { label: "Applications by site", detail: "IT Applications · Duplicate entries reconciled", status: "ready" },
      { label: "Buyer / seller scope", detail: "Deal Office · Transfer scope approved", status: "ready" },
    ],
    decision: "Use the approved inventory for both buyer and seller plans.",
    challenge: "Teams work from competing versions of the deal inventory.",
    outcome: "Every team plans against the same scope.",
  },
  {
    id: "exit",
    label: "TSA exit",
    icon: Repeat2,
    record: "Seller-hosted identity",
    context: "Service exit · TSA-008",
    status: "review",
    rows: [
      { label: "Buyer accounts provisioned", detail: "Identity team · Account inventory matched", status: "ready" },
      { label: "Application access tested", detail: "IT Applications · Test evidence attached", status: "ready" },
      { label: "Exit notice approved", detail: "Legal · Notice awaiting sign-off", status: "review" },
    ],
    decision: "Send exit notice once Legal approves it and the service owner signs off.",
    challenge: "TSA obligations are tracked apart from migration plans.",
    outcome: "Teams have the evidence to decide when seller support can end.",
  },
  {
    id: "handoff",
    label: "Buyer–seller handoff",
    icon: UsersRound,
    record: "Supplier contract transfer",
    context: "Handoff record · HO-032",
    status: "review",
    rows: [
      { label: "Buyer owner assigned", detail: "Procurement · Category lead confirmed", status: "ready" },
      { label: "Open actions transferred", detail: "Deal Office · Decision history attached", status: "ready" },
      { label: "Supplier consent", detail: "Legal · Counterparty response pending", status: "review" },
    ],
    decision: "Keep the consent action open with the buyer’s Legal team after handoff.",
    challenge: "Context gets lost at the buyer–seller handoff.",
    outcome: "The buyer sees what transfers and what’s still open.",
  },
] as const;

type Scenario = (typeof scenarios)[number];

function StatusBadge({ status }: { status: Status }) {
  const { label, icon: Icon, color } = states[status];
  return (
    <span className={`inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded px-2 py-1 text-[11px] font-semibold leading-4 ${color}`}>
      <Icon aria-hidden="true" className="size-3" />
      {label}
    </span>
  );
}

export default function PlatformOutcomeExplorer() {
  const explorerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [playback, setPlayback] = useState<"auto" | "playing" | "paused">("auto");
  const prefersReducedMotion = useSyncExternalStore(subscribeToMotion, reducedMotion, noReducedMotionOnServer);
  const isPlaying = playback === "playing" || (playback === "auto" && !prefersReducedMotion);
  const [manualAnnouncement, setManualAnnouncement] = useState("");

  useEffect(() => {
    const explorer = explorerRef.current;
    if (!explorer || !("IntersectionObserver" in window)) return;
    const visibleRatio = 0.35;
    let intersecting = false;
    const syncVisibility = () => setInView(intersecting && document.visibilityState !== "hidden");
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = Boolean(entry?.isIntersecting && entry.intersectionRatio >= visibleRatio);
      syncVisibility();
    }, { threshold: visibleRatio, rootMargin: "-72px 0px -5% 0px" });
    observer.observe(explorer);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!isPlaying || !inView) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % scenarios.length);
    }, scenarioDuration);
    return () => window.clearTimeout(timer);
  }, [activeIndex, inView, isPlaying]);

  function selectScenario(index: number) {
    setPlayback("paused");
    setActiveIndex(index);
    const scenario = scenarios[index];
    setManualAnnouncement(`${scenario.label}: ${scenario.record}. ${scenario.outcome}`);
  }

  return (
    <div ref={explorerRef} className="mt-6 grid overflow-hidden rounded-xl border border-zinc-200 bg-[#f4f7fb] md:grid-cols-[minmax(11rem,.29fr)_minmax(0,1fr)]">
      <div className="border-b border-zinc-200 px-3 py-4 sm:px-4 md:border-b-0 md:border-r md:py-5">
        <div className="mb-2 flex min-h-9 items-center justify-between gap-1.5 pl-2">
          <p className="text-[10px] font-semibold uppercase leading-tight tracking-[0.12em] text-zinc-500">Choose a scenario</p>
          <button
            type="button"
            aria-label={isPlaying ? "Pause automatic scenario playback" : "Resume automatic scenario playback"}
            onClick={() => {
              setManualAnnouncement("");
              setPlayback(isPlaying ? "paused" : "playing");
            }}
            className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1 rounded-md border border-zinc-200 bg-white px-1.5 text-xs font-medium text-[#1559a6] hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1559a6] sm:px-2"
          >
            {isPlaying ? <Pause aria-hidden="true" className="size-3" /> : <Play aria-hidden="true" className="size-3" />}
            {isPlaying ? "Pause" : "Resume"}
          </button>
        </div>
        <div role="group" aria-label="Execution scenarios" className="grid grid-cols-2 gap-1.5 md:grid-cols-1">
          {scenarios.map(({ id, label, icon: Icon }, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={selected}
                aria-controls="platform-outcome-record"
                onClick={() => selectScenario(index)}
                className={`flex min-h-11 min-w-0 cursor-pointer items-center gap-2 rounded-md border px-2 py-1.5 text-left text-xs font-medium leading-snug focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1559a6] sm:text-sm ${selected ? "border-blue-200 bg-white text-[#1559a6]" : "border-transparent text-zinc-700 hover:bg-white"}`}
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                <span>{label}</span>
                {selected && <ArrowRight aria-hidden="true" className="ml-auto hidden size-3 shrink-0 lg:block" />}
              </button>
            );
          })}
        </div>
      </div>
      <div id="platform-outcome-record" className="min-w-0 p-3 sm:p-5">
        <div className="rounded-t-lg border border-[#071b42] bg-[#071b42]">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3.5 py-2.5 text-xs text-blue-100 sm:px-4">
            <p className="flex items-center gap-2"><PanelTop aria-hidden="true" className="size-3.5 shrink-0" /> MergeVista deal workspace</p>
            <p className="text-[10px] font-medium uppercase tracking-wider text-blue-200">Example deal</p>
          </div>
        </div>
        <div className="grid">
          {scenarios.map((scenario, index) => (
            <div key={scenario.id} aria-hidden={index !== activeIndex} className={`col-start-1 row-start-1 min-w-0 ${index === activeIndex ? styles.active : "invisible"}`}>
              <ScenarioRecord scenario={scenario} />
            </div>
          ))}
        </div>
        <p aria-live="polite" aria-atomic="true" className="sr-only">{manualAnnouncement}</p>
      </div>
    </div>
  );
}

function ScenarioRecord({ scenario }: { scenario: Scenario }) {
  const ActiveIcon = scenario.icon;

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 rounded-b-lg border border-t-0 border-zinc-200 bg-white px-3.5 py-3.5 sm:px-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <ActiveIcon aria-hidden="true" className="hidden size-9 shrink-0 rounded-md bg-blue-50 p-2 text-[#1559a6] sm:block" />
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wide text-zinc-500">{scenario.context}</p>
              <h3 className="mt-0.5 text-base font-semibold leading-snug tracking-tight text-zinc-950 sm:text-lg">{scenario.record}</h3>
            </div>
          </div>
          <StatusBadge status={scenario.status} />
        </div>
        <ul className="mt-3 divide-y divide-zinc-200 border-y border-zinc-200">
          {scenario.rows.map(({ label, detail, status }) => (
            <li key={label} className="flex items-center justify-between gap-2 py-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-zinc-900 sm:text-sm">{label}</p>
                <p className="mt-0.5 text-xs leading-snug text-zinc-600">{detail}</p>
              </div>
              <StatusBadge status={status} />
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-start gap-2 text-xs font-medium leading-5 text-[#1559a6] sm:text-sm">
          <FileCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {scenario.decision}
        </p>
      </div>
      <p className="mt-3 text-sm leading-6 text-zinc-600">
        {scenario.challenge} <strong className="font-semibold text-[#071b42]">{scenario.outcome}</strong>
      </p>
    </div>
  );
}
