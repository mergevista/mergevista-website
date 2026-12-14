import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { brand, supportMailto } from "../lib/brand";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { pageMetadata } from "../lib/seo";
import ContactForm from "./ContactForm";

export const metadata = pageMetadata(
  "Contact MergeVista | Sales, Support & Partnerships",
  "Talk to MergeVista about fit, pricing, or an upcoming transaction. Send a message without booking a demo, or find the right contact for support or partnerships.",
  "/contact",
);
const routes = [
  {
    title: "Product demos",
    text: "See how MergeVista could support your acquisition, separation, or TSA exit.",
    action: "Book a demo",
    href: "/book-a-demo",
  },
  {
    title: "Guided trial",
    text: "Try MergeVista in a dedicated workspace with a simulated M&A deal.",
    action: "Apply for a guided trial",
    href: "/guided-trial",
  },
  {
    title: "Customer support",
    text: "Get help with workspace access, product questions, or an existing engagement.",
    action: brand.supportEmail,
    href: supportMailto(),
  },
  {
    title: "General inquiries",
    text: "For partnerships, media, and other company inquiries.",
    action: brand.contactEmail,
    href: `mailto:${brand.contactEmail}`,
  },
];
export default function Page() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <SiteHeader />
      <div className="mx-auto max-w-[1232px] px-5 pt-10 pb-12 sm:pt-12 lg:px-8 lg:pt-16 lg:pb-16">
        <header className="mb-6 sm:mb-8">
          <h1 className={typeScale.heroTitle}>Contact MergeVista</h1>
          <p className={`mt-3 text-zinc-600 ${typeScale.lead}`}>We typically respond within one business day.</p>
        </header>

        <section id="talk-to-us" aria-labelledby="talk-to-us-heading" className="mb-8 grid scroll-mt-24 items-start gap-6 lg:mb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-10">
          <div>
            <h2 id="talk-to-us-heading" className={`leading-tight ${typeScale.sectionTitle}`}>Talk to our team</h2>
            <p className={`mt-3 max-w-md text-zinc-600 ${typeScale.body}`}>
              Have a question about fit, pricing, or an upcoming transaction? Send us a note. We can reply by email or set up a short call. No demo required.
            </p>
            <a href={`mailto:${brand.contactEmail}`} className={`mt-3 inline-flex min-h-11 max-w-full items-center gap-2 text-[#1559a6] underline underline-offset-4 ${typeScale.link}`}>
              <Mail aria-hidden="true" className="size-4 shrink-0" /> <span className="break-all">Email {brand.contactEmail}</span>
            </a>
          </div>
          <div className="min-w-0 rounded-xl border border-zinc-200 bg-[#f5f8fc] p-4 sm:p-6">
            <ContactForm />
          </div>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-10">
          <section aria-labelledby="contact-options">
            <h2 id="contact-options" className="sr-only">Contact options</h2>
            <ul className="divide-y divide-zinc-200 border-y border-zinc-200">
              {routes.map(({ title, text, action, href }) => (
                <li key={title}>
                  <Link href={href} className="group grid min-w-0 items-center gap-x-6 gap-y-2 px-1 py-4 transition-colors hover:bg-[#f6f8fc] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1559a6] sm:grid-cols-[minmax(0,1fr)_auto] sm:px-3">
                    <div className="min-w-0">
                      <h3 className={`leading-snug tracking-tight ${typeScale.featureTitle}`}>{title}</h3>
                      <p className={`mt-1 text-zinc-600 ${typeScale.detail}`}>{text}</p>
                    </div>
                    <span className={`inline-flex min-w-0 items-center gap-2 text-[#1559a6] underline-offset-4 group-hover:underline ${typeScale.link}`}>
                      <span className="break-words">{action}</span>
                      <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <aside aria-labelledby="business-address" className="rounded-lg border border-zinc-200 bg-[#f5f8fc] p-5 sm:p-6">
            <h2 id="business-address" className={`text-[#1559a6] ${typeScale.eyebrow}`}>Business address</h2>
            <address className={`mt-2 text-zinc-600 not-italic ${typeScale.body}`}>
              <strong className="font-medium text-zinc-950">{brand.legalName}</strong>
              <br />9355 John W. Elliott Drive, Suite 25
              <br />Frisco, TX 75033
              <br />United States
            </address>
          </aside>
        </div>
      </div>
      <SiteFooter bordered />
    </main>
  );
}
