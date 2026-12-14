"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "../components/poc/button";
import { marketingType as typeScale } from "../lib/marketingTypography";

const field = `grid min-w-0 gap-1.5 text-zinc-800 ${typeScale.link}`;
const input = "min-h-11 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-base font-normal text-zinc-950 placeholder:text-zinc-500 focus-visible:border-[#1559a6] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1559a6] sm:text-sm";
const columns = "grid min-w-0 gap-4 sm:grid-cols-2";

export default function BookDemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submitDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const fields = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/demo-request", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName: fields.get("firstName"), lastName: fields.get("lastName"), email: fields.get("email"), company: fields.get("company"), role: fields.get("role"), transactionType: fields.get("transactionType"), message: fields.get("message"), website: fields.get("website"), consent: fields.get("consent") === "on" }),
      });
      if (!response.ok) throw new Error("Request failed");
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("We could not send your request. Please try again or email hello@mergevista.com.");
    } finally { setSubmitting(false); }
  }

  if (submitted) {
    return (
      <div role="status">
        <span className="mb-4 grid size-9 place-items-center rounded-full border border-blue-200 bg-white text-[#1559a6]">
          <Check aria-hidden="true" className="size-4" />
        </span>
        <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Request received</p>
        <h2 id="demo-request-heading" className={`mt-2 leading-tight ${typeScale.sectionTitle}`}>Thank you for your interest in MergeVista.</h2>
        <p className={`mt-3 text-zinc-600 ${typeScale.body}`}>A member of our team will review your request and contact you within one business day to arrange a focused product conversation.</p>
        <ol className={`mt-4 list-decimal space-y-1 pl-5 text-zinc-700 ${typeScale.detail}`}>
          <li>We review your priorities</li>
          <li>We tailor the conversation</li>
          <li>We schedule your demonstration</li>
        </ol>
        <Link href="/" className={`mt-4 inline-flex min-h-9 items-center gap-2 text-[#1559a6] hover:underline ${typeScale.link}`}>
          Return to the homepage <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <form className="grid gap-4" onSubmit={submitDemo} aria-labelledby="demo-request-heading">
      <h2 id="demo-request-heading" className={`leading-tight tracking-tight ${typeScale.featureTitle}`}>Your demo request</h2>
      <label className="sr-only" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className={columns}>
        <label className={field}>First name<input className={input} name="firstName" autoComplete="given-name" required /></label>
        <label className={field}>Last name<input className={input} name="lastName" autoComplete="family-name" required /></label>
      </div>
      <label className={field}>Work email<input className={input} name="email" type="email" autoComplete="email" placeholder="name@company.com" required /></label>
      <div className={columns}>
        <label className={field}>Company<input className={input} name="company" autoComplete="organization" required /></label>
        <label className={field}>Job title or role<input className={input} name="role" autoComplete="organization-title" required /></label>
      </div>
      <label className={field}>
        Transaction type
        <select className={input} name="transactionType" defaultValue="" required>
          <option value="" disabled>Select an area</option>
          <option>Acquisition</option>
          <option>Divestiture</option>
          <option>Integration</option>
          <option>Separation</option>
          <option>General platform evaluation</option>
        </select>
      </label>
      <label className={field}>
        <span className="flex flex-wrap items-baseline justify-between gap-x-2">How can we help? <small className={`font-normal text-zinc-600 ${typeScale.caption}`}>Optional</small></span>
        <textarea className={input} name="message" rows={4} placeholder="Tell us about your priorities, transaction or evaluation." />
      </label>
      <label className={`flex items-start gap-3 border-t border-zinc-200 pt-4 text-zinc-600 ${typeScale.detail}`}>
        <input className="mt-1.5 size-4 shrink-0 accent-[#1559a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1559a6]" name="consent" type="checkbox" required />
        <span>By submitting this form, I agree that MergeVista LLC may use the information provided to respond to my request, as described in our <Link className="text-[#1559a6] underline underline-offset-2" href="/privacy">Privacy Notice</Link>.</span>
      </label>
      {error && <p className={`rounded-md border border-red-200 bg-red-50 p-3 text-red-800 ${typeScale.detail}`} role="alert">{error}</p>}
      <div>
        <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? "Sending…" : "Request a demo"} <ArrowRight aria-hidden="true" />
        </Button>
        <p className={`mt-2 text-zinc-600 ${typeScale.caption}`}>We typically respond within one business day.</p>
      </div>
    </form>
  );
}
