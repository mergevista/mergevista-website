import { ChevronDown } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import BackToTop from "../components/BackToTop";
import { brand, supportMailto } from "../lib/brand";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata("MergeVista Terms of Service | Platform Use", "Review the terms governing eligibility, accounts, customer data, acceptable use, intellectual property and access to the MergeVista website and platform.", brand.legalPaths.terms);

const sections = [
  ["eligibility", "Eligibility and accounts"],
  ["service", "Use of the service"],
  ["customer-data", "Customer data"],
  ["intellectual-property", "Intellectual property"],
  ["confidentiality", "Confidentiality and security"],
  ["third-party", "Third-party services"],
  ["availability", "Availability and changes"],
  ["disclaimers", "Disclaimers and liability"],
  ["termination", "Suspension and termination"],
  ["law", "Governing law"],
  ["contact", "Contact us"],
];

function TermsLinks() {
  return (
    <ol className="mt-2 grid gap-0.5">
      {sections.map(([id, label], index) => (
        <li key={id}>
          <a href={`#${id}`} className={`flex min-h-9 items-baseline gap-2 rounded-md px-2 py-1.5 text-zinc-700 hover:bg-blue-50 hover:text-[#1559a6] focus-visible:outline-2 focus-visible:outline-[#1559a6] ${typeScale.detail}`}>
            <span aria-hidden="true" className={`shrink-0 font-mono text-[#1559a6] ${typeScale.caption}`}>{String(index + 1).padStart(2, "0")}</span>
            {label}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function TermsPage() {
  return <main className="min-h-screen bg-white text-zinc-950" id="top">
    <SiteHeader />
    <header className="border-b border-zinc-200 bg-[#f6f8fc]">
      <div className="mx-auto max-w-[1232px] px-5 py-9 sm:py-12 lg:px-8 lg:py-16">
        <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Legal</p>
        <h1 className={`mt-3 ${typeScale.heroTitle}`}>Terms of Service</h1>
        <p className={`mt-3 max-w-2xl text-zinc-600 ${typeScale.lead}`}>These terms govern access to the MergeVista website and platform unless a separate written agreement applies.</p>
        <p className={`mt-4 text-zinc-600 ${typeScale.caption}`}>Effective {brand.termsEffectiveDate}</p>
      </div>
    </header>

    <div className="mx-auto grid max-w-[1232px] items-start gap-6 px-5 py-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:py-12">
      <nav aria-label="On this page" className="min-w-0 rounded-lg border border-zinc-200 bg-[#f6f8fc] p-3.5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
        <div className="hidden lg:block">
          <p className={`px-2 text-[#1559a6] ${typeScale.eyebrow}`}>On this page</p>
          <TermsLinks />
        </div>
        <details className="group lg:hidden">
          <summary className={`flex min-h-8 cursor-pointer list-none items-center justify-between gap-2 rounded-md px-2 text-[#1559a6] focus-visible:outline-2 focus-visible:outline-[#1559a6] [&::-webkit-details-marker]:hidden ${typeScale.link}`}>
            On this page <ChevronDown aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180" />
          </summary>
          <TermsLinks />
        </details>
      </nav>
      <article className={`min-w-0 max-w-[76ch] text-zinc-700 [&_section]:scroll-mt-24 [&_section]:border-t [&_section]:border-zinc-200 [&_section]:py-5 [&_section:first-child]:border-0 [&_section:first-child]:pt-0 sm:[&_section]:py-6 [&_section>span]:mb-1 [&_section>span]:block [&_section>span]:font-mono [&_section>span]:text-xs [&_section>span]:text-[#1559a6] [&_h2]:text-xl [&_h2]:leading-snug [&_h2]:font-medium [&_h2]:tracking-tight [&_h2]:text-zinc-950 [&_p]:mt-3 [&_a]:break-words [&_a]:text-[#1559a6] [&_a]:underline [&_a]:underline-offset-2 ${typeScale.body}`}>
        <section>
          <h2>Agreement and order of precedence</h2>
          <p>These Terms of Service (&quot;Terms&quot;) are an agreement between you and {brand.legalName} (&quot;MergeVista,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). By accessing our website or platform, you agree to these Terms.</p>
          <p>If your organization has a signed order form, master services agreement, subscription agreement, data-processing agreement or other written agreement with MergeVista, that agreement controls to the extent it conflicts with these Terms.</p>
        </section>

        <section id="eligibility"><span>01</span><h2>Eligibility and accounts</h2>
          <p>The platform is intended for authorized business users. You must provide accurate account information, protect your sign-in credentials and promptly notify your administrator or MergeVista of suspected unauthorized access. You may not share an individual account or use another person’s account.</p>
          <p>Your organization controls invitations, workspace membership and assigned permissions. Access may be limited or removed by your organization or MergeVista when required to protect the service or enforce applicable agreements.</p>
        </section>

        <section id="service"><span>02</span><h2>Use of the service</h2>
          <p>You may use the service only for lawful business purposes and in accordance with your organization’s authorization. You may not attempt to bypass access controls, interfere with service operation, introduce malicious code, probe for vulnerabilities without written permission, scrape the service, or use it to violate another person’s rights.</p>
          <p>You are responsible for the accuracy, legality and appropriateness of information you enter, import or upload and for decisions made using platform outputs.</p>
        </section>

        <section id="customer-data"><span>03</span><h2>Customer data</h2>
          <p>As between MergeVista and the customer organization, the customer retains its rights in information submitted to its workspace. The customer authorizes MergeVista to host, process, transmit and display that information as needed to provide, secure, support and improve the contracted service.</p>
          <p>Customers and users must not submit information they lack authority to process. Retention, return and deletion obligations may be further defined in the applicable customer agreement.</p>
        </section>

        <section id="intellectual-property"><span>04</span><h2>Intellectual property</h2>
          <p>MergeVista and its licensors retain all rights in the website, platform, software, designs, documentation and related technology. Except for the limited right to use the service under an applicable agreement, no rights are transferred to you. Feedback may be used to improve MergeVista without restriction or payment, provided it does not identify a customer or disclose customer confidential information.</p>
        </section>

        <section id="confidentiality"><span>05</span><h2>Confidentiality and security</h2>
          <p>Users must handle workspace information as confidential unless their organization authorizes otherwise. MergeVista maintains safeguards designed to protect the service, as described on our <a href={brand.legalPaths.security}>Security &amp; Trust page</a>. No online service can guarantee absolute security.</p>
        </section>

        <section id="third-party"><span>06</span><h2>Third-party services</h2>
          <p>The service may interoperate with third-party identity, hosting, analytics, communication or AI services. Their services are governed by their own terms. MergeVista is not responsible for third-party products outside its control, although commitments in a signed customer agreement continue to apply.</p>
        </section>

        <section id="availability"><span>07</span><h2>Availability and changes</h2>
          <p>We may maintain, update or modify the service and may temporarily interrupt access for maintenance, security or operational reasons. Any service-level commitments are stated only in a signed customer agreement; these public Terms do not create a service-level agreement.</p>
        </section>

        <section id="disclaimers"><span>08</span><h2>Disclaimers and liability</h2>
          <p>Except as expressly provided in a signed customer agreement, the website and service are provided “as is” and “as available” to the extent permitted by law. MergeVista does not provide legal, tax, accounting or investment advice, and platform information does not replace professional judgment.</p>
          <p>To the maximum extent permitted by law, MergeVista will not be liable under these public Terms for indirect, incidental, special, consequential or punitive damages, or for lost profits, revenues, goodwill or data. Limitations and remedies in a signed customer agreement control for contracted services.</p>
        </section>

        <section id="termination"><span>09</span><h2>Suspension and termination</h2>
          <p>We may suspend or terminate access when reasonably necessary to address a security threat, unlawful activity, material breach, nonpayment under an applicable agreement or risk to the service or other users. Customer-agreement provisions govern termination of paid services and disposition of customer data.</p>
        </section>

        <section id="law"><span>10</span><h2>Governing law</h2>
          <p>These Terms are governed by the laws of the State of {brand.governingLaw}, without regard to conflict-of-law principles. Unless a signed customer agreement states otherwise, any legal action relating to these Terms must be brought in the state or federal courts located in {brand.venue}, and each party consents to their jurisdiction.</p>
          <p>If any provision is unenforceable, the remaining provisions continue in effect. A failure to enforce a provision is not a waiver. We may update these Terms by publishing a revised version and effective date.</p>
        </section>

        <section id="contact" className="mt-3 rounded-lg bg-[#eef4fd] px-4 sm:px-6"><span>11</span><h2>Contact us</h2>
          <p>Questions about these Terms may be sent to <a href={supportMailto("Legal question")}>{brand.supportEmail}</a>.</p>
        </section>
        <BackToTop />
      </article>
    </div>
    <SiteFooter bordered />
  </main>;
}
