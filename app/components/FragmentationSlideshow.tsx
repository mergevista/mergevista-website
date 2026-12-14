"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./FragmentationSlideshow.module.css";

const scenes = [
  {
    name: "Inventory",
    headline: "Inventory is in Excel",
    artifact: "Device inventory · Excel",
    image: "device-inventory",
    width: 1100,
    height: 590,
    alt: "Excel inventory listing five laptops in Finland with replacement coverage unconfirmed.",
    note: "Local repair coverage still to confirm in Finland.",
  },
  {
    name: "Project plan",
    headline: "Project plans live in Microsoft Project or Excel",
    artifact: "TSA exit project plan · Excel",
    image: "project-plan",
    width: 1140,
    height: 610,
    alt: "Excel project plan with milestones for the vendor check, laptop test, exit review, and June 30 service exit.",
    note: "The plan has dates and dependencies. The proof that each task is done lives elsewhere.",
  },
  {
    name: "Email",
    headline: "Follow-ups and decisions are in email",
    artifact: "Re: Device support handover · Mail",
    image: "email-thread",
    width: 1150,
    height: 640,
    alt: "Email from Procurement asking to keep Finland open pending local laptop replacement confirmation.",
    note: "The latest decision is buried in a reply.",
  },
  {
    name: "Contracts & licenses",
    headline: "Contracts and licenses are in separate files",
    artifact: "Vendor support and license schedule · Word",
    image: "vendor-agreement",
    width: 1100,
    height: 474,
    alt: "Vendor agreement excerpt calling for written confirmation of warranty and buyer license rights.",
    note: "Check what rights apply to the buyer after separation.",
  },
  {
    name: "TSA schedule",
    headline: "TSA obligations are in the service schedule",
    artifact: "Schedule B: Transitional services · Word",
    image: "tsa-schedule",
    width: 1100,
    height: 546,
    alt: "Separate TSA schedule showing the seller provides employee device support through June 30.",
    note: "The seller’s support ends on June 30.",
  },
  {
    name: "Risks & actions",
    headline: "Risks and actions are in another tracker",
    artifact: "Transition risk and action log · Excel",
    image: "risk-tracker",
    width: 1140,
    height: 610,
    alt: "Excel action tracker showing the open Finland coverage risk and a replacement test due June 12.",
    note: "The test has an owner and due date. The evidence lives elsewhere.",
  },
];

export default function FragmentationSlideshow() {
  const [position, setPosition] = useState({ current: 0, previous: -1, direction: "forward" });
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const panel = root.current;
    if (!panel) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const stopForReducedMotion = () => {
      if (preference.matches) setPlaying(false);
    };
    preference.addEventListener("change", stopForReducedMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(panel);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", stopForReducedMotion);
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const timer = window.setTimeout(() => {
      setPosition(({ current }) => ({
        current: (current + 1) % scenes.length,
        previous: current,
        direction: "forward",
      }));
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [inView, playing, position.current]);

  function select(index: number, direction?: "back" | "forward") {
    setPlaying(false);
    setPosition((old) => old.current === index ? old : ({
      current: index,
      previous: old.current,
      direction: direction ?? (index < old.current ? "back" : "forward"),
    }));
  }

  const { current, previous, direction } = position;

  return (
    <section ref={root} aria-label="Illustrative slideshow of disconnected transition records" aria-roledescription="carousel" className="min-w-0 text-white">
      <p className="sr-only" aria-live={playing ? "off" : "polite"}>{scenes[current].headline}</p>
      <div className={styles.viewport}>
        <div className={styles.track} data-direction={direction}>
          {scenes.map(({ name, headline, artifact, image, width, height, alt, note }, index) => (
            <article key={name} aria-hidden={current !== index} className={styles.slide}
              data-state={current === index ? (previous < 0 ? "initial" : "active") : previous === index ? "leaving" : "idle"}>
              <h3 className="text-lg font-medium tracking-tight">{headline}</h3>
              <figure className="mt-3">
                <div className="relative aspect-[1.75/1]">
                  <Image
                    src={`/transition-records/${image}.webp`}
                    alt={alt}
                    width={width}
                    height={height}
                    sizes="(max-width: 1023px) 95vw, (max-width: 1560px) 59vw, 900px"
                    className="absolute left-0 top-0 h-auto max-h-full w-auto max-w-full rounded-md object-contain object-left-top ring-1 ring-inset ring-white/20"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-slate-300">
                  {artifact}
                </figcaption>
              </figure>
              <p className="mt-2 text-sm leading-6 text-slate-200">{note}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-2">
          <span className="min-w-16 text-xs font-medium text-slate-300">{current + 1} of {scenes.length}</span>
          <div className="flex items-center" role="group" aria-label="Choose a slide">
            {scenes.map(({ name }, index) => (
              <button key={name} type="button" aria-label={name} aria-pressed={index === current}
                onClick={() => select(index)} className="group grid size-9 cursor-pointer place-items-center rounded-md hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-blue-200">
                <span aria-hidden="true" className="size-2 rounded-full bg-slate-400 group-aria-pressed:bg-blue-200" />
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1" role="group" aria-label="Slideshow controls">
          <button type="button" aria-label="Previous slide" onClick={() => select((current + scenes.length - 1) % scenes.length, "back")} className={styles.control}>
            <ChevronLeft size={17} aria-hidden="true" />
          </button>
          <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)} className={styles.control}>
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <button type="button" aria-label="Next slide" onClick={() => select((current + 1) % scenes.length, "forward")} className={styles.control}>
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
