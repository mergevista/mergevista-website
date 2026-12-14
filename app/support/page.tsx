import { Mail } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import BackToTop from "../components/BackToTop";
import { Button } from "../components/poc/button";
import { brand, supportMailto } from "../lib/brand";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata("MergeVista Product & Account Support", "Contact MergeVista support for transaction workspace access, product assistance, security concerns, privacy requests and customer account questions.", brand.legalPaths.support);

export default function SupportPage() {
  return (
    <main id="top" className="min-h-screen bg-white text-zinc-950">
      <SiteHeader />

      <header className="border-b border-zinc-200 bg-[#f5f8fc]">
        <div className="mx-auto max-w-[1232px] px-5 py-9 sm:py-12 lg:px-8 lg:py-16">
          <h1 className={typeScale.heroTitle}>MergeVista Support</h1>
          <p className={`mt-3 max-w-2xl text-zinc-600 ${typeScale.lead}`}>Get assistance with workspace access, product questions, security concerns or privacy requests.</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button asChild size="lg">
              <a href={supportMailto("MergeVista support request")}>
                <Mail aria-hidden="true" /> Email support
              </a>
            </Button>
            <span className={`break-words text-zinc-600 ${typeScale.detail}`}>{brand.supportEmail}</span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1232px] items-start gap-7 px-5 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-12 lg:px-8 lg:py-12">
        <div className="min-w-0">
          <section aria-labelledby="support-topics-heading">
            <h2 id="support-topics-heading" className={`leading-tight ${typeScale.sectionTitle}`}>Help by topic</h2>
            <div className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
              <section id="access" aria-labelledby="access-heading" className="scroll-mt-24 py-4 sm:py-5">
                <h3 id="access-heading" className={`leading-snug tracking-tight ${typeScale.featureTitle}`}>Workspace access</h3>
                <div className={`mt-2 text-zinc-700 [&_a]:font-medium [&_a]:break-words [&_a]:text-[#1559a6] [&_a]:underline [&_a]:underline-offset-2 ${typeScale.body}`}>
                  <p>For invitations, role assignments or access to a specific deal, first contact your organization’s MergeVista administrator. If an invitation fails or you cannot sign in, contact us and include your business email address and organization name.</p>
                </div>
              </section>
              <section id="product" aria-labelledby="product-heading" className="scroll-mt-24 py-4 sm:py-5">
                <h3 id="product-heading" className={`leading-snug tracking-tight ${typeScale.featureTitle}`}>Product assistance</h3>
                <div className={`mt-2 text-zinc-700 [&_a]:font-medium [&_a]:break-words [&_a]:text-[#1559a6] [&_a]:underline [&_a]:underline-offset-2 ${typeScale.body}`}>
                  <p>We can help investigate unexpected behavior, imports, exports and workflow questions. Include the module, deal, action attempted and the time the issue occurred. Screenshots are helpful when they do not expose sensitive transaction information.</p>
                </div>
              </section>
              <section id="security" aria-labelledby="security-heading" className="scroll-mt-24 py-4 sm:py-5">
                <h3 id="security-heading" className={`leading-snug tracking-tight ${typeScale.featureTitle}`}>Security concerns</h3>
                <div className={`mt-2 text-zinc-700 [&_a]:font-medium [&_a]:break-words [&_a]:text-[#1559a6] [&_a]:underline [&_a]:underline-offset-2 ${typeScale.body}`}>
                  <p>Report suspected unauthorized access or a vulnerability to <a href={supportMailto("Security concern")}>{brand.supportEmail}</a> with “Security concern” in the subject. Do not include passwords, authentication tokens or sensitive customer data in the initial message. For current security practices, see our <a href={brand.legalPaths.security}>Security &amp; Trust page</a>.</p>
                </div>
              </section>
              <section id="privacy" aria-labelledby="privacy-heading" className="scroll-mt-24 py-4 sm:py-5">
                <h3 id="privacy-heading" className={`leading-snug tracking-tight ${typeScale.featureTitle}`}>Privacy requests</h3>
                <div className={`mt-2 text-zinc-700 [&_a]:font-medium [&_a]:break-words [&_a]:text-[#1559a6] [&_a]:underline [&_a]:underline-offset-2 ${typeScale.body}`}>
                  <p>Send privacy questions or requests to <a href={supportMailto("Privacy request")}>{brand.supportEmail}</a> with “Privacy request” in the subject. Workspace-data requests should normally be directed first to the organization that controls the workspace. We may verify identity before acting on a request.</p>
                </div>
              </section>
            </div>
          </section>
          <p className={`mt-5 text-zinc-600 ${typeScale.detail}`}>
            We review requests on a best-effort basis and prioritize active security incidents and access-impacting issues. Any contractual support hours or response commitments are defined in the applicable customer agreement.
          </p>
          <BackToTop />
        </div>

        <aside id="request" aria-labelledby="support-request-heading" className="min-w-0 scroll-mt-24 rounded-lg border border-blue-200 bg-[#eef4fd] p-4 sm:p-5 lg:sticky lg:top-24">
          <h2 id="support-request-heading" className={`leading-snug tracking-tight ${typeScale.featureTitle}`}>What to include</h2>
          <ul className={`mt-3 list-disc space-y-2 pl-5 text-zinc-700 ${typeScale.detail}`}>
            <li>Your name, business email and organization.</li>
            <li>A concise description of the issue and expected result.</li>
            <li>The affected module or page and approximate time.</li>
            <li>Any visible error message or support reference.</li>
          </ul>
          <p className={`mt-3 border-t border-blue-200 pt-3 text-zinc-700 ${typeScale.detail}`}>
            Never send passwords, one-time codes, access tokens or unnecessary transaction data.
          </p>
        </aside>
      </div>

      <SiteFooter bordered />
    </main>
  );
}
