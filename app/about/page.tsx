import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { Button } from "../components/poc/button";
import { brand, canonicalUrl } from "../lib/brand";
import { marketingType as typeScale } from "../lib/marketingTypography";
import { pageMetadata } from "../lib/seo";
export const metadata = pageMetadata(
  "About MergeVista | Founders, Leadership & Advisors",
  "Meet the founders and advisors behind MergeVista and learn why M&A practitioners built a platform for integration, separation, and TSA exit.",
  "/about",
);
const principles = [
  [
    "Connected execution",
    "Keep inventories, plans, dependencies, decisions and evidence connected across the complete transaction.",
  ],
  [
    "Shared accountability",
    "Give sellers, buyers and transaction leaders a common operating model with clear ownership.",
  ],
  [
    "Evidence-backed decisions",
    "Make recommendations and decisions traceable to the transaction data and documents that support them.",
  ],
  [
    "Human-governed AI",
    "Use AI to accelerate understanding and action while keeping experienced people in control.",
  ],
];

const leadershipStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Rajeev Shankar",
      jobTitle: "Co-Founder & CEO",
      image: canonicalUrl("/team/rajeev-shankar-clean.png"),
      sameAs: ["https://www.linkedin.com/in/rajeevps/"],
      worksFor: { "@id": `${brand.websiteUrl}/#organization` },
    },
    {
      "@type": "Person",
      name: "Manoj Pillai",
      jobTitle: "Co-Founder & Chief Growth Officer",
      image: canonicalUrl("/team/manoj-pillai-clean.png"),
      description:
        "Global business leader and entrepreneur with 29 years of experience leading enterprise transformation, managing substantial P&L responsibility and scaling startups across international markets.",
      sameAs: ["https://www.linkedin.com/in/manojgpillai/"],
      worksFor: { "@id": `${brand.websiteUrl}/#organization` },
    },
  ],
};

const founders = [
  {
    id: "rajeev-shankar",
    name: "Rajeev Shankar",
    role: "Co-Founder & CEO",
    photo: "/team/rajeev-shankar-clean.png",
    framing: "origin-[48%_28%] translate-x-[4%] scale-[1.48] object-[50%_36%]",
    profile: "https://www.linkedin.com/in/rajeevps/",
    summary: "Enterprise technology leader with more than 25 years of experience, including complex integrations and separations.",
    bio: "Rajeev brings more than 25 years of experience in enterprise technology leadership, M&A execution and complex business transitions. Across leadership roles at GE, Infosys and TCS, he has built and scaled technology practices, led global teams and helped organizations navigate high-stakes integration and separation programs. He previously co-founded and served as CEO of Datalakes, a big data analytics startup, scaling the business and its delivery capabilities from concept to commercial operation. His transaction experience includes leadership roles supporting the Dow–DuPont merger and subsequent spin-offs, Bed Bath & Beyond divestitures, a FactSet acquisition, and acquisitions and separations at IFF and GE HealthCare. These experiences led him to found MergeVista and build a more connected, governed approach to M&A transition execution.",
  },
  {
    id: "manoj-pillai",
    name: "Manoj Pillai",
    role: "Co-Founder & Chief Growth Officer",
    photo: "/team/manoj-pillai-clean.png",
    framing: "object-top",
    profile: "https://www.linkedin.com/in/manojgpillai/",
    summary: "Global business leader with 29 years of experience leading enterprise transformations and growing startups.",
    bio: "Manoj Pillai, Co-Founder and Chief Growth Officer of MergeVista, is a global business leader and entrepreneur with 29 years of experience leading large-scale enterprise transformations and building and scaling startups. He has held P&L responsibility of up to US$500 million and brings extensive telecommunications experience from work with T-Mobile, Nokia and Vodafone Idea. In EV infrastructure, he secured Tesla Supercharger construction business—turning an emerging opportunity into a commercial relationship and a committed delivery program. At MergeVista, Manoj leads growth strategy, market development and customer relationships.",
  },
] as const;

type CompanyPerson = {
  id: string;
  name: string;
  role: string;
  photo: string;
  framing: string;
  profile: string;
  summary: string;
  bio?: string | readonly string[];
};

const michelle: CompanyPerson = {
  id: "michelle-sheedy",
  name: "Michelle Sheedy",
  role: "Strategic Advisor",
  photo: "/team/michelle-sheedy.png",
  framing: "object-top",
  profile: "https://www.linkedin.com/in/michelle-sheedy-353855/",
  summary: "Former Vice President, Digital — Global Acquisition, Alliance, Divestiture & Supply Chain, Pfizer",
  bio: [
    "Michelle Sheedy brings deep experience in M&A and digital transformation. At Pfizer, she was responsible for a $500M+ portfolio of digital acquisition, divestiture, and collaboration initiatives, spanning the deal lifecycle from assessment and diligence through carve-out or integration and closeout. Her experience includes over 30+ transactions including major transactions such as Seagen, Viatris, GSK, Biohaven, and Hospira, with a focus on helping organizations manage complexity while protecting critical business operations.",
    "A seasoned transformation leader, Michelle has also led enterprise digital and supply chain initiatives, built capabilities in business process management and governance, and helped translate strategic change into practical execution. As digital lead for Pfizer’s Seagen integration, she helped shape a distinctive Day 1 employee-integration approach; across her M&A work, integrations and divestitures were completed without disruption to critical functions. She brings an operator’s perspective to advising leadership teams on deal execution, transformation, and sustainable value creation.",
    "As a strategic advisor to MergeVista, Michelle helps guide the company’s direction and growth, drawing on her experience to ensure the platform addresses the practical needs of teams executing complex M&A transitions.",
  ],
};

const michael: CompanyPerson = {
  id: "michael-spires",
  name: "Michael Spires",
  role: "Technology Strategy Advisor",
  photo: "/team/michael-spires.jpg",
  framing: "object-top",
  profile: "https://www.linkedin.com/in/michaelspires/",
  summary: "Former CIO, Americold Logistics",
};

function CompanyPersonCard({ person }: { person: CompanyPerson }) {
  const paragraphs = typeof person.bio === "string" ? [person.bio] : person.bio ?? [];
  const hasBio = paragraphs.length > 0;
  const profileLink = (
    <a
      href={person.profile}
      target="_blank"
      rel="noreferrer"
      aria-label={`${person.name} on LinkedIn (opens in a new tab)`}
      className={`${hasBio ? "mt-3 " : ""}inline-flex min-h-8 items-center gap-1.5 text-[#1559a6] underline-offset-4 hover:underline ${typeScale.link}`}
    >
      LinkedIn profile <ArrowUpRight aria-hidden="true" className="size-4" />
    </a>
  );

  return (
    <article aria-labelledby={person.id} className="min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="grid grid-cols-[minmax(0,.7fr)_minmax(0,1fr)]">
        <div className="relative min-h-48 overflow-hidden bg-[#edf2f8] sm:min-h-56">
          <Image
            src={person.photo}
            alt={person.name}
            fill
            sizes="(min-width: 1280px) 240px, (min-width: 768px) 22vw, 42vw"
            className={`object-cover ${person.framing}`}
          />
        </div>
        <div className="flex min-w-0 flex-col justify-center px-3 py-4 sm:p-5 lg:p-6">
          <h3 id={person.id} className={`leading-tight tracking-tight ${typeScale.featureTitle}`}>{person.name}</h3>
          <p className={`mt-1 text-[#1559a6] ${typeScale.caption}`}>{person.role}</p>
          <p className={`mt-3 text-zinc-600 ${typeScale.detail}`}>{person.summary}</p>
        </div>
      </div>
      {hasBio ? (
        <details className="group border-t border-zinc-200">
          <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-4 text-[#1559a6] hover:bg-[#f5f8fc] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1559a6] [&::-webkit-details-marker]:hidden sm:px-5 ${typeScale.link}`}>
            Read full bio <span className="sr-only">for {person.name}</span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0 motion-safe:transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-4 pt-1 pb-5 sm:px-5">
            <div className={`space-y-3 text-zinc-600 ${typeScale.body}`}>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            {profileLink}
          </div>
        </details>
      ) : (
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 border-t border-zinc-200 px-4 sm:px-5">
          <p className={`text-zinc-600 ${typeScale.detail}`}>Bio coming soon.</p>
          {profileLink}
        </div>
      )}
    </article>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(leadershipStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />

      <section aria-labelledby="about-heading" className="border-b border-zinc-200 bg-[#f5f8fc]">
        <div className="mx-auto max-w-[1232px] px-5 py-12 sm:py-16 lg:px-8 lg:py-20">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>About MergeVista</p>
          <div className="mt-4 grid items-end gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
            <h1 id="about-heading" className={typeScale.heroTitle}>
              Built by practitioners.
              <span className="block text-[#1559a6]">For M&amp;A teams.</span>
            </h1>
            <p className={`max-w-lg text-zinc-600 lg:border-l lg:border-blue-200 lg:pl-6 ${typeScale.lead}`}>
              We built MergeVista to help teams keep operations running while they integrate an acquisition, separate a business, or exit a TSA.
            </p>
          </div>
        </div>
      </section>

      <section id="leadership" aria-labelledby="leadership-heading" className="scroll-mt-24">
        <div className="mx-auto max-w-[1232px] px-5 pt-11 pb-8 lg:px-8 lg:pt-16 lg:pb-10">
          <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>Leadership</p>
          <h2 id="leadership-heading" className={`mt-2 leading-tight ${typeScale.sectionTitle}`}>Meet the founders.</h2>
          <div className="mt-6 grid items-start gap-4 md:grid-cols-2 lg:gap-6">
            {founders.map((founder) => <CompanyPersonCard key={founder.id} person={founder} />)}
          </div>
        </div>
      </section>

      <section id="advisors" aria-labelledby="advisors-heading" className="scroll-mt-24">
        <div className="mx-auto max-w-[1232px] px-5 pb-11 lg:px-8 lg:pb-16">
          <h2 id="advisors-heading" className={`leading-tight ${typeScale.sectionTitle}`}>Advisors</h2>
          <div className="mt-6 grid items-start gap-4 md:grid-cols-2 lg:gap-6">
            <CompanyPersonCard person={michelle} />
            <CompanyPersonCard person={michael} />
          </div>
        </div>
      </section>

      <section id="our-story" aria-labelledby="company-story-heading" className="scroll-mt-24 bg-[#071b42] text-white">
        <div className="mx-auto grid max-w-[1232px] gap-6 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:px-8 lg:py-16">
          <div>
            <p className={`text-blue-200 ${typeScale.eyebrow}`}>Why we built MergeVista</p>
            <h2 id="company-story-heading" className={`mt-3 max-w-lg leading-tight ${typeScale.sectionTitle}`}>The deal is signed. The work is far from done.</h2>
          </div>
          <div className="max-w-xl">
            <p className={`text-blue-100 ${typeScale.lead}`}>
              An integration or separation runs across teams, companies, and timelines that weren’t designed to work together.
            </p>
            <p className={`mt-4 text-blue-100 ${typeScale.body}`}>
              Too often, the plan is in one place and the evidence behind it is somewhere else. Our mission is to give teams one workspace for the decisions, dependencies, and evidence they need from Day 1 planning through stabilization and TSA exit.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="company-principles-heading" className="bg-[#f5f8fc]">
        <div className="mx-auto grid max-w-[1232px] gap-6 px-5 py-11 lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] lg:gap-14 lg:px-8 lg:py-16">
          <div>
            <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>How we build</p>
            <h2 id="company-principles-heading" className={`mt-2 leading-tight ${typeScale.sectionTitle}`}>What we believe.</h2>
            <p className={`mt-3 max-w-sm text-zinc-600 ${typeScale.body}`}>
              Our design partners and early customers help us stay focused on the work transaction teams actually do.
            </p>
          </div>
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {principles.map(([title, detail]) => (
              <li key={title} className="border-t border-zinc-200 py-3.5">
                <h3 className={typeScale.detailTitle}>{title}</h3>
                <p className={`mt-1 text-zinc-600 ${typeScale.detail}`}>{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="company-news-heading" className="border-y border-zinc-200">
        <div className="mx-auto max-w-[1232px] px-5 py-10 lg:px-8 lg:py-12">
          <h2 id="company-news-heading" className={`leading-tight ${typeScale.sectionTitle}`}>Company news</h2>
          <Link href="/news" className={`mt-2 inline-flex min-h-9 items-center gap-2 text-[#1559a6] hover:underline ${typeScale.link}`}>
            Read company updates <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="company-next-step" className="mx-auto flex max-w-[1232px] flex-wrap items-center justify-between gap-5 px-5 py-10 lg:px-8 lg:py-12">
        <h2 id="company-next-step" className={`leading-tight ${typeScale.sectionTitle}`}>Let’s talk about your next deal.</h2>
        <Button asChild size="lg">
          <Link href="/book-a-demo">Talk with our team <ArrowRight aria-hidden="true" /></Link>
        </Button>
      </section>

      <SiteFooter bordered />
    </main>
  );
}
