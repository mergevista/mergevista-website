"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "../components/poc/button";
import { brand } from "../lib/brand";
import { marketingType as typeScale } from "../lib/marketingTypography";

const endpoint = "/api/contact-request";
const field = `grid min-w-0 gap-1.5 text-zinc-800 ${typeScale.link}`;
const input = "min-h-11 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-base font-normal text-zinc-950 focus-visible:border-[#1559a6] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1559a6]";

export default function ContactForm() {
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "preview">("ready");
  const [error, setError] = useState("");

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setError("Please enter your name, email, and a message.");
      return;
    }

    setError("");
    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website: fields.get("website") }),
      });
      if (response.status === 400) {
        setError("Please check your name, email, and message and try again.");
        setStatus("ready");
        return;
      }
      if (response.status !== 202 || (await response.json()).ok !== true) throw new Error("Message not accepted");
      const isLocalPreview =
        ["127.0.0.1", "localhost", "[::1]"].includes(window.location.hostname) &&
        response.headers.get("X-MergeVista-Preview") === "1";
      setStatus(isLocalPreview ? "preview" : "sent");
    } catch {
      setError("We couldn’t send your message. Please try again or email us directly.");
      setStatus("ready");
    }
  }

  if (status === "sent" || status === "preview") {
    return (
      <div role="status" className="flex items-start gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-blue-200 bg-white text-[#1559a6]">
          <Check aria-hidden="true" className="size-4" />
        </span>
        <div>
          <h3 className={typeScale.featureTitle}>{status === "preview" ? "Preview submission received" : "Message sent"}</h3>
          <p className={`mt-1 text-zinc-600 ${typeScale.detail}`}>
            {status === "preview" ? "This is a local test. No email was sent." : "Thanks for reaching out. We’ll reply to the email address you provided."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form method="post" action={endpoint} onSubmit={submitContact} className="grid gap-4" aria-labelledby="contact-message-heading" aria-describedby="contact-privacy-note" aria-busy={status === "sending"}>
      <h3 id="contact-message-heading" className={typeScale.featureTitle}>Send us a message</h3>
      <div hidden>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        <label className={field}>Name<input className={input} name="name" autoComplete="name" maxLength={120} required /></label>
        <label className={field}>Email<input className={input} name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label className={field}>
        Message
        <textarea className={`${input} resize-y`} name="message" rows={4} maxLength={2000} aria-describedby="contact-message-note" required />
      </label>
      <p id="contact-message-note" className={`-mt-2 text-zinc-600 ${typeScale.caption}`}>Please don’t include confidential deal details.</p>
      {error && (
        <p className={`rounded-md border border-red-200 bg-red-50 p-3 text-red-800 ${typeScale.detail}`} role="alert">
          {error} <a href={`mailto:${brand.contactEmail}`} className="underline underline-offset-2">{brand.contactEmail}</a>
        </p>
      )}
      <div>
        <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
          {status === "sending" ? "Sending…" : "Send message"} <ArrowRight aria-hidden="true" />
        </Button>
        <p id="contact-privacy-note" className={`mt-2 text-zinc-600 ${typeScale.caption}`}>
          We use your details to reply. See our <Link href={brand.legalPaths.privacy} className="text-[#1559a6] underline underline-offset-2">Privacy Notice</Link>.
        </p>
      </div>
    </form>
  );
}
