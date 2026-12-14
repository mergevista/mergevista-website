import type { ReactNode } from "react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import BackToTop from "../components/BackToTop";
import { brand, supportMailto } from "../lib/brand";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata("MergeVista Security & Trust | Platform Controls", "Review the identity, access, workspace isolation, data protection, audit and operational controls used to protect MergeVista customer data.", brand.legalPaths.security);

const sections = [
  ["identity", "Identity and access"],
  ["isolation", "Workspace isolation"],
  ["protection", "Data protection"],
  ["accountability", "Audit and accountability"],
  ["operations", "Secure operations"],
  ["responsibility", "Shared responsibility"],
  ["report", "Report a concern"],
] as const;

type SectionId = (typeof sections)[number][0];

function numberFor(index: number) {
  return String(index + 1).padStart(2, "0");
}

function SecuritySection({ id, title, children }: { id: SectionId; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-24 ${id === "report" ? "mt-6 rounded-lg border border-blue-200 bg-[#eef4fd] p-4 sm:p-6" : "border-t border-zinc-200 py-5 sm:py-6"}`}>
      <div className="flex items-baseline gap-3">
        <span aria-hidden="true" className={`font-mono text-[#1559a6] ${typeScale.caption}`}>{numberFor(sections.findIndex(([key]) => key === id))}</span>
        <h2 id={`${id}-heading`} className={`leading-snug tracking-tight ${typeScale.featureTitle}`}>{title}</h2>
      </div>
      <div className={`mt-3 space-y-3 text-zinc-700 [&_a]:font-medium [&_a]:break-words [&_a]:text-[#1559a6] [&_a]:underline [&_li+li]:mt-1.5 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 ${typeScale.body}`}>
        {children}
      </div>
    </section>
  );
}

export default function SecurityPage() {
  return (
    <main id="top" className="min-h-screen bg-white text-zinc-950">
      <SiteHeader />

      <header className="border-b border-zinc-200 bg-[#f6f8fc]">
        <div className="mx-auto max-w-[1232px] px-5 py-9 sm:py-12 lg:px-8 lg:py-16">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Security by design</p>
          <h1 className={`mt-3 ${typeScale.heroTitle}`}>Security &amp; Trust</h1>
          <p className={`mt-3 max-w-2xl text-zinc-600 ${typeScale.lead}`}>
            MergeVista is designed to protect sensitive IT M&amp;A information through controlled identity, scoped authorization, workspace separation and accountable activity.
          </p>
          <p className={`mt-4 text-zinc-600 ${typeScale.caption}`}>Last reviewed {brand.securityReviewDate}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1232px] items-start gap-6 px-5 py-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:py-12">
        <nav aria-labelledby="security-outline" className="min-w-0 rounded-lg border border-zinc-200 bg-[#f6f8fc] p-3 sm:p-4 lg:sticky lg:top-24">
          <p id="security-outline" className={`px-2 text-[#1559a6] ${typeScale.eyebrow}`}>On this page</p>
          <ul className="mt-2 grid gap-0.5 sm:grid-cols-2 lg:grid-cols-1">
            {sections.map(([id, label], index) => (
              <li key={id}>
                <a href={`#${id}`} className={`flex min-h-9 items-baseline gap-2 rounded-md px-2 py-1.5 text-zinc-700 hover:bg-blue-50 hover:text-[#1559a6] focus-visible:outline-2 focus-visible:outline-[#1559a6] ${typeScale.detail}`}>
                  <span aria-hidden="true" className={`shrink-0 font-mono text-[#1559a6] ${typeScale.caption}`}>{numberFor(index)}</span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="min-w-0 max-w-[76ch]">
          <section aria-labelledby="security-approach-heading" className="pb-5 sm:pb-6">
            <h2 id="security-approach-heading" className={`leading-snug tracking-tight ${typeScale.featureTitle}`}>Our approach</h2>
            <p className={`mt-3 text-zinc-700 ${typeScale.body}`}>
              Transaction workspaces contain commercially sensitive inventories, obligations, decisions and evidence. MergeVista applies security controls throughout the account and workspace lifecycle. This page describes current platform practices and is not a claim of a third-party certification.
            </p>
          </section>

        <SecuritySection id="identity" title="Identity and access">
          <ul><li>Microsoft Entra ID authentication supports invited business users, including users whose email is not hosted by Microsoft.</li><li>Microsoft credentials are handled by Microsoft; MergeVista does not receive a user’s Microsoft password.</li><li>Administrators assign organization, deal and responsibility-level access according to a user’s role.</li><li>Accounts and assignments can be disabled or removed when access is no longer required.</li></ul>
        </SecuritySection>

        <SecuritySection id="isolation" title="Workspace isolation">
          <p>Platform authorization scopes customer users to their organization and the deals, modules and responsibilities they are permitted to access. Administrative functions are separately restricted. MergeVista validates these boundaries in the application service rather than relying only on what is visible in the browser.</p>
        </SecuritySection>

        <SecuritySection id="protection" title="Data protection">
          <ul><li>MergeVista is hosted using managed Microsoft Azure services.</li><li>Platform and identity traffic is protected in transit using HTTPS.</li><li>Authentication sessions use secure, HTTP-only cookies in deployed environments.</li><li>Application secrets and service credentials are kept outside browser-delivered code and managed separately from source code.</li></ul>
          <p>Specific customer security requirements, data locations and retention commitments are addressed through the applicable service agreement and implementation configuration.</p>
        </SecuritySection>

        <SecuritySection id="accountability" title="Audit and accountability">
          <p>MergeVista maintains audit and evidence history for supported administrative and transaction activities. Identity assignments and invitation status provide administrators visibility into who has been provisioned and whether access remains active. Operational authentication failures are logged without recording passwords or authentication tokens.</p>
        </SecuritySection>

        <SecuritySection id="operations" title="Secure operations">
          <p>We use controlled deployment workflows, environment-specific configuration, least-privilege service access, application validation and monitoring to operate the service. Security-relevant changes are reviewed and tested before deployment. We assess reported vulnerabilities and security events based on their potential impact and take appropriate containment and remediation action.</p>
        </SecuritySection>

        <SecuritySection id="responsibility" title="Shared responsibility">
          <p>MergeVista secures the platform and its operation. Customer administrators are responsible for inviting the correct individuals, assigning appropriate roles, reviewing access periodically, removing access promptly, and configuring their Microsoft identity policies—including multifactor authentication and conditional access—according to their organization’s requirements.</p>
        </SecuritySection>

        <SecuritySection id="report" title="Report a security concern">
          <p>To report a suspected vulnerability, unauthorized access or other security concern, email <a href={supportMailto("Security concern")}>{brand.supportEmail}</a> with “Security concern” in the subject line. Do not include passwords, authentication tokens or sensitive transaction data in the initial message.</p>
        </SecuritySection>
          <BackToTop />
        </article>
      </div>

      <SiteFooter bordered />
    </main>
  );
}
