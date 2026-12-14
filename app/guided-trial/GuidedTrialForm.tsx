"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "../components/poc/button";
import { marketingType as typeScale } from "../lib/marketingTypography";

const field = `grid min-w-0 gap-1.5 text-zinc-800 ${typeScale.link}`;
const input = "min-h-11 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-base font-normal text-zinc-950 placeholder:text-zinc-500 focus-visible:border-[#1559a6] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1559a6] sm:text-sm";
const columns = "grid min-w-0 gap-4 sm:grid-cols-2";

export default function GuidedTrialForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submitTrial(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const fields = new FormData(event.currentTarget);
    const message = ["GUIDED TRIAL APPLICATION", `Use case: ${fields.get("useCase")}`, `Expected activity: ${fields.get("activity")}`, `Timeline: ${fields.get("timeline")}`, `Evaluation goals: ${fields.get("goals") || "Not provided"}`].join("\n");
    try {
      const response = await fetch("/api/demo-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ firstName: fields.get("firstName"), lastName: fields.get("lastName"), email: fields.get("email"), company: fields.get("company"), role: fields.get("role"), transactionType: "General platform evaluation", message, website: fields.get("website"), consent: fields.get("consent") === "on" }) });
      if (!response.ok) throw new Error("Request failed");
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("We could not send your application. Please try again or email hello@mergevista.com.");
    } finally { setSubmitting(false); }
  }

  if (submitted) {
    return (
      <div role="status">
        <span className="mb-4 grid size-9 place-items-center rounded-full border border-blue-200 bg-[#eef4fd] text-[#1559a6]">
          <Check aria-hidden="true" className="size-4" />
        </span>
        <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Application received</p>
        <h2 id="trial-application-heading" className={`mt-2 leading-tight ${typeScale.sectionTitle}`}>Thank you for considering MergeVista.</h2>
        <p className={`mt-3 text-zinc-600 ${typeScale.body}`}>
          We will review your organization, evaluation goals and timing, then contact you within one business day about the appropriate next step.
        </p>
        <ol className={`mt-4 list-decimal space-y-1 pl-5 text-zinc-700 ${typeScale.detail}`}>
          <li>We review your application</li>
          <li>We schedule a discovery conversation</li>
          <li>We define the evaluation plan</li>
        </ol>
        <Link href="/" className={`mt-4 inline-flex min-h-9 items-center gap-2 text-[#1559a6] hover:underline ${typeScale.link}`}>
          Return to the homepage <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <form className="grid gap-5" onSubmit={submitTrial} aria-labelledby="trial-application-heading">
      <div>
        <h2 id="trial-application-heading" className={`leading-tight tracking-tight ${typeScale.featureTitle}`}>Trial application</h2>
        <p className={`mt-1 text-zinc-600 ${typeScale.detail}`}>Tell us about your organization and what you’d like to evaluate.</p>
      </div>
      <label className="sr-only" aria-hidden="true">
        Website <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <fieldset className="grid min-w-0 gap-4 border-t border-zinc-200 pt-3">
        <legend className={`pr-3 text-[#1559a6] ${typeScale.eyebrow}`}>Your details</legend>
        <div className={columns}>
          <label className={field}>First name<input className={input} name="firstName" autoComplete="given-name" required /></label>
          <label className={field}>Last name<input className={input} name="lastName" autoComplete="family-name" required /></label>
        </div>
        <label className={field}>Work email<input className={input} name="email" type="email" autoComplete="email" placeholder="name@company.com" required /></label>
        <div className={columns}>
          <label className={field}>Organization<input className={input} name="company" autoComplete="organization" required /></label>
          <label className={field}>Role<input className={input} name="role" autoComplete="organization-title" required /></label>
        </div>
      </fieldset>

      <fieldset className="grid min-w-0 gap-4 border-t border-zinc-200 pt-3">
        <legend className={`pr-3 text-[#1559a6] ${typeScale.eyebrow}`}>Your evaluation</legend>
        <label className={field}>
          Primary use case
          <select className={input} name="useCase" defaultValue="" required>
            <option value="" disabled>Select a use case</option>
            <option>Acquisition execution</option>
            <option>Divestiture or carve-out</option>
            <option>Day 1 readiness</option>
            <option>TSA operations and exit</option>
            <option>Migration readiness</option>
            <option>Advisory or partner evaluation</option>
            <option>Other organizational evaluation</option>
          </select>
        </label>
        <div className={columns}>
          <label className={field}>
            Expected transaction activity
            <select className={input} name="activity" defaultValue="" required>
              <option value="" disabled>Select activity</option>
              <option>One active transaction</option>
              <option>Multiple active transactions</option>
              <option>Transaction expected</option>
              <option>Building a repeatable capability</option>
              <option>Advisory or partner assessment</option>
            </select>
          </label>
          <label className={field}>
            Evaluation timeline
            <select className={input} name="timeline" defaultValue="" required>
              <option value="" disabled>Select timeline</option>
              <option>Within 30 days</option>
              <option>1–3 months</option>
              <option>3–6 months</option>
              <option>More than 6 months</option>
            </select>
          </label>
        </div>
        <label className={field}>
          <span className="flex flex-wrap items-baseline justify-between gap-x-2">What would you like to evaluate? <small className={`font-normal text-zinc-600 ${typeScale.caption}`}>Optional</small></span>
          <textarea className={input} name="goals" rows={4} placeholder="Tell us about the workflows, transaction needs or outcomes you want to explore." />
        </label>
      </fieldset>

      <label className={`flex items-start gap-3 border-t border-zinc-200 pt-4 text-zinc-600 ${typeScale.detail}`}>
        <input className="mt-1.5 size-4 shrink-0 accent-[#1559a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1559a6]" name="consent" type="checkbox" required />
        <span>By submitting this form, I agree that MergeVista LLC may use the information provided to respond to my request, as described in our <Link className="text-[#1559a6] underline underline-offset-2" href="/privacy">Privacy Notice</Link>.</span>
      </label>
      {error && <p className={`rounded-md border border-red-200 bg-red-50 p-3 text-red-800 ${typeScale.detail}`} role="alert">{error}</p>}
      <div>
        <Button size="lg" type="submit" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? "Sending…" : "Apply for a guided trial"} <ArrowRight aria-hidden="true" />
        </Button>
        <p className={`mt-2 text-zinc-600 ${typeScale.caption}`}>Trial access is reviewed and provisioned by MergeVista.</p>
      </div>
    </form>
  );
}
