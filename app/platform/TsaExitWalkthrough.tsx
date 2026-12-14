"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, CalendarDays, Check, CircleCheck, CirclePause, ClipboardCheck,
  FileText, Package, Pause, Play, Plug, RotateCcw, ShieldCheck, Users, Wallet,
} from "lucide-react";
import styles from "./TsaExitWalkthrough.module.css";

const payrollService = { id: "TSA-07", name: "Payroll processing" };
const stageDuration = 4800;
type Playback = "idle" | "playing" | "paused";

const stages = [
  {
    label: "Operational baseline",
    title: "Map payroll coverage.",
    state: "Baseline confirmed",
    tone: "blue",
    link: { href: "#ai-capabilities", label: "See how AI maps TSA services" },
  },
  {
    label: "Plans & governance",
    title: "Assign the buyer’s handoff.",
    state: "Exit plan in progress",
    tone: "blue",
  },
  {
    label: "Day 1 readiness",
    title: "Payroll can run. The TSA stays open.",
    state: "Day 1 ready · Exit blocked",
    tone: "amber",
  },
  {
    label: "Stabilization & TSA exit",
    title: "Review the evidence for exit.",
    state: "Ready for sign-off",
    tone: "green",
  },
] as const;

const tones = {
  blue: "bg-blue-50 text-[#1559a6]",
  green: "bg-emerald-50 text-emerald-800",
  amber: "bg-amber-50 text-amber-900",
  neutral: "bg-zinc-100 text-zinc-700",
};

const otherServices = [
  { label: "Identity & access", id: "TSA-02", icon: ShieldCheck },
  { label: "Benefits administration", id: "TSA-04", icon: Users },
  { label: "ERP support", id: "TSA-06", icon: Package },
];

const baselineRecords = [
  { label: "Source", title: "TSA schedule", detail: "Coverage and notice terms", icon: FileText },
  { label: "Service", title: "Payroll processing", detail: "Seller’s pay calendar", icon: CalendarDays },
  { label: "Scope", title: "Covered employees", detail: "Linked workforce records", icon: Users },
];

const handoffOwners = [
  { team: "People & HR", task: "Confirm the employee roster", status: "In progress", tone: "blue", icon: Users },
  { team: "Technology", task: "Validate the payroll data feed", status: "After roster approval", tone: "neutral", icon: Plug },
  { team: "Finance", task: "Approve payroll funding", status: "Before first live run", tone: "neutral", icon: Wallet },
] as const;

const readiness = [
  { label: "Day 1 continuity", title: "Seller payroll confirmed", detail: "First post-close pay run covered.", icon: CircleCheck, color: "border-emerald-200 bg-emerald-50 text-emerald-900" },
  { label: "TSA exit", title: "Buyer test run not reconciled", detail: "Must be cleared before exit.", icon: CirclePause, color: "border-amber-200 bg-amber-50 text-amber-900" },
];

const exitEvidence = [
  { label: "Test run reconciled", owner: "People & HR + Finance" },
  { label: "First independent pay run verified", owner: "Finance" },
  { label: "Notice requirement met", owner: "Legal" },
];

function StageVisual({ step }: { step: number }) {
  if (step === 0) {
    return (
      <>
        <ol aria-label="Payroll records linked to the TSA schedule" className="grid gap-2 md:grid-cols-3 md:gap-8">
          {baselineRecords.map(({ label, title, detail, icon: Icon }, i) => (
            <li key={label} className={`relative flex items-start gap-3 rounded-lg border p-3 md:flex-col md:gap-2 md:p-4 ${i === 1 ? "border-blue-200 bg-blue-50" : "border-zinc-200 bg-white"}`}>
              {i > 0 && <ArrowRight aria-hidden="true" className="absolute -left-6 top-1/2 hidden size-4 -translate-y-1/2 text-[#1559a6] md:block" />}
              <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#1559a6] md:size-6" />
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">{label}</p>
                <p className="mt-0.5 text-sm font-medium leading-snug">{title}</p>
                <p className="mt-0.5 text-xs leading-snug text-zinc-600">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs leading-5 text-zinc-600">AI extracts the terms. A reviewer verifies them against the agreement.</p>
      </>
    );
  }

  if (step === 1) {
    return (
      <ul aria-label="Payroll handoff workstream owners" className="grid gap-2.5 md:grid-cols-3">
        {handoffOwners.map(({ team, task, status, tone, icon: Icon }) => (
          <li key={team} className="flex items-start gap-3 rounded-lg border border-zinc-200 border-t-2 border-t-[#1559a6] p-3 md:flex-col md:gap-2 md:p-4">
            <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#1559a6] md:size-6" />
            <div className="flex min-w-0 flex-1 flex-col items-start">
              <p className="text-xs font-medium text-zinc-600">{team}</p>
              <p className="mt-0.5 flex-1 text-sm font-medium leading-snug md:min-h-9">{task}</p>
              <span className={`mt-2 rounded px-2 py-1 text-[11px] font-medium ${tones[tone]}`}>{status}</span>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  if (step === 2) {
    return (
      <div className="grid gap-2.5 sm:grid-cols-2">
        {readiness.map(({ label, title, detail, icon: Icon, color }) => (
          <div key={label} className={`flex items-start gap-3 rounded-lg border p-3 sm:min-h-35 sm:flex-col sm:gap-2 sm:p-4 ${color}`}>
            <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 sm:size-8" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider">{label}</p>
              <p className="mt-1 text-base font-medium leading-snug">{title}</p>
              <p className="mt-1 text-xs leading-snug">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200">
      <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-semibold sm:px-4">
        <ClipboardCheck aria-hidden="true" className="size-4 text-[#1559a6]" /> Payroll exit evidence
      </div>
      <ul className="divide-y divide-zinc-200">
        {exitEvidence.map(({ label, owner }) => (
          <li key={label} className="flex items-center gap-2 px-3 py-2.5 sm:px-4">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
              <Check aria-hidden="true" className="size-3.5" />
            </span>
            <div className="flex w-full flex-wrap items-baseline justify-between gap-x-3">
              <p className="text-sm font-medium leading-snug">{label}</p>
              <p className="text-xs text-zinc-600">{owner}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="border-t border-amber-100 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900 sm:px-4">Pending formal exit approval.</p>
    </div>
  );
}

export default function TsaExitWalkthrough() {
  const [step, setStep] = useState(0);
  const [playback, setPlayback] = useState<Playback>("idle");
  const [replayCount, setReplayCount] = useState(0);
  const [inView, setInView] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const autoplayHandled = useRef(false);
  const stage = stages[step];

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let intersecting = false;
    const updateVisibility = () => {
      const visible = intersecting && document.visibilityState !== "hidden";
      setInView(visible);
      if (visible && !motion.matches && !autoplayHandled.current) {
        autoplayHandled.current = true;
        setPlayback("playing");
      }
    };
    const updateMotion = () => {
      if (motion.matches) setPlayback((current) => current === "playing" ? "paused" : current);
      updateVisibility();
    };
    const visibleRatio = 0.35;
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = Boolean(entry?.isIntersecting && entry.intersectionRatio >= visibleRatio);
      updateVisibility();
    }, { threshold: visibleRatio, rootMargin: "-72px 0px -6% 0px" });
    observer.observe(panel);
    document.addEventListener("visibilitychange", updateVisibility);
    motion.addEventListener("change", updateMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (playback !== "playing" || !inView) return;
    const timer = window.setTimeout(() => {
      setStep((step + 1) % stages.length);
    }, stageDuration);
    return () => window.clearTimeout(timer);
  }, [inView, playback, replayCount, step]);

  const selectStage = (index: number) => {
    autoplayHandled.current = true;
    setPlayback("paused");
    setStep(index);
  };

  const replay = () => {
    autoplayHandled.current = true;
    if (!("IntersectionObserver" in window)) setInView(true);
    setStep(0);
    setReplayCount((count) => count + 1);
    setPlayback("playing");
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-950 shadow-[0_28px_80px_rgba(7,27,66,0.18)]">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-zinc-200 bg-[#fcfcfc] px-4 py-3.5 sm:px-6">
        <span className="flex items-center gap-2 text-sm font-medium">
          <Wallet aria-hidden="true" className="size-4 text-[#1559a6]" />
          TSA exit workspace <span className="hidden text-zinc-500 sm:inline">/ Carve-out</span>
        </span>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:gap-x-3">
          <span className="text-xs text-zinc-600">Illustrative walkthrough</span>
          <button
            type="button"
            onClick={() => setPlayback(playback === "playing" ? "paused" : "playing")}
            disabled={playback === "idle"}
            className={`inline-flex h-8 w-[4.75rem] items-center justify-center gap-1.5 rounded-md text-xs font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-[#1559a6] ${playback === "idle" ? "invisible" : ""}`}
          >
            {playback === "paused" ? <><Play aria-hidden="true" className="size-3.5" /> Resume</> : <><Pause aria-hidden="true" className="size-3.5" /> Pause</>}
          </button>
          <button type="button" onClick={replay} className="inline-flex h-8 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-xs font-medium text-[#1559a6] hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-[#1559a6]">
            <RotateCcw aria-hidden="true" className="size-3.5" /> Replay
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-px border-b border-zinc-200 bg-zinc-200 md:grid-cols-4" role="group" aria-label="Walkthrough stages">
        {stages.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={step === index}
            aria-controls="tsa-stage-panel"
            onClick={() => selectStage(index)}
            className={`relative flex min-h-14 items-center gap-2 px-3 py-3 text-left text-xs font-medium transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1559a6] sm:px-5 sm:text-sm ${step === index ? "bg-blue-50 text-[#1559a6] shadow-[inset_0_-2px_#1559a6]" : "bg-white text-zinc-700 hover:bg-zinc-50"}`}
          >
            <span aria-hidden="true" className="shrink-0 font-mono text-[11px] opacity-75">0{index + 1}</span>
            {label}
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-[215px_minmax(0,1fr)] xl:grid-cols-[230px_minmax(0,1fr)]">
        <aside aria-label="Illustrative TSA services" className="hidden border-r border-zinc-200 bg-zinc-50 p-3.5 lg:block">
          <p className="px-2 py-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-500">TSA services</p>
          <div className="flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-2.5 text-[#1559a6]">
            <Wallet aria-hidden="true" className="size-4 shrink-0" />
            <div className="text-xs font-semibold">{payrollService.name}<span className="mt-0.5 block font-normal">{payrollService.id} · In focus</span></div>
          </div>
          {otherServices.map(({ label, id, icon: Icon }) => (
            <div key={id} className="flex items-center gap-2 border-b border-zinc-200/80 px-2.5 py-3 text-xs text-zinc-600">
              <Icon aria-hidden="true" className="size-4 shrink-0 text-zinc-500" />
              <span>{label}</span>
              <span className="ml-auto shrink-0 text-[10px] text-zinc-500">{id}</span>
            </div>
          ))}
        </aside>
        <div id="tsa-stage-panel" className="min-w-0 px-4 py-5 sm:px-7 sm:py-7">
          <p className="sr-only" role="status" aria-live={playback === "playing" ? "off" : "polite"}>{stage.label}: {stage.state}</p>
          <div ref={panelRef} className="grid isolate">
            {stages.map((view, index) => (
              <div key={view.label} className={styles.stage} data-active={step === index} aria-hidden={step !== index}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#1559a6]">{payrollService.id} <span className="px-1 text-zinc-400">/</span> {payrollService.name}</p>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${tones[view.tone]}`}>{view.state}</span>
                </div>
                <h3 className="mt-3 text-[clamp(1.3rem,2.65vw,2rem)] font-medium leading-tight tracking-[-0.035em]">{view.title}</h3>
                <div className="mt-4 md:min-h-[178px]">
                  <StageVisual step={index} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
            {"link" in stage && <Link className="text-sm font-medium text-[#1559a6] hover:underline" href={stage.link.href}>{stage.link.label}</Link>}
            <button type="button" onClick={() => selectStage((step + 1) % stages.length)} className="ml-auto inline-flex items-center gap-2 rounded-md bg-[#1559a6] px-3 py-2 text-xs font-medium text-white hover:bg-[#0f4a8a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1559a6]">
              {step < stages.length - 1 ? (
                <>Next stage <ArrowRight aria-hidden="true" className="size-3.5" /></>
              ) : (
                <>Back to start <RotateCcw aria-hidden="true" className="size-3.5" /></>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
