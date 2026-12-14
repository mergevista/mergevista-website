"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./WorkstreamIllustration.module.css";

export default function WorkstreamMotion({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const illustrations = section.querySelectorAll("[data-workstream-animation]");
    const visibleRatio = 0.35;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-in-view", entry.isIntersecting && entry.intersectionRatio >= visibleRatio);
      }
    }, { threshold: visibleRatio, rootMargin: "-72px 0px 0px 0px" });
    illustrations.forEach((illustration) => observer.observe(illustration));

    const syncVisibility = () => section.toggleAttribute("data-background", document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);

    return () => {
      observer.disconnect();
      illustrations.forEach((illustration) => illustration.removeAttribute("data-in-view"));
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  return (
    <div ref={sectionRef} className={`mt-5 ${styles.motion}`} data-playing={playing}>
      <div className={`mb-2.5 flex justify-end ${styles.motionControl}`}>
        <button
          type="button"
          aria-label={playing ? "Pause Workstreams illustrations" : "Play Workstreams illustrations"}
          onClick={() => setPlaying((current) => !current)}
          className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-xs font-medium text-[#1559a6] hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1559a6]"
        >
          {playing ? <Pause aria-hidden="true" size={13} /> : <Play aria-hidden="true" size={13} />}
          {playing ? "Pause motion" : "Play motion"}
        </button>
      </div>
      {children}
    </div>
  );
}
