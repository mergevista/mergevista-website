import type { Metadata } from "next";
import SiteFooter from "../../components/SiteFooter";
import SiteHeader from "../../components/SiteHeader";
import ArticleStructuredData from "../ArticleStructuredData";
import ArticleHero from "../ArticleHero";
import { ArticleBody, ArticleCta, ArticleTakeaway } from "../ArticleLayout";
import RelatedInsights from "../RelatedInsights";

const title = "Who Fixes the Laptop After TSA Exit?";
const description = "How carve-out teams can confirm country-level laptop support, test repair and replacement paths, and make coverage part of TSA exit readiness.";
const slug = "who-fixes-the-laptop-after-tsa-exit";
const path = `/insights/${slug}`;
const url = `https://www.mergevista.com${path}`;
const published = "2026-12-05";
const socialImage = "/og-mergevista.png";

export const metadata: Metadata = {
  title: "Laptop Support After TSA Exit | MergeVista",
  description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, publishedTime: published, images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function LaptopSupportAfterTsaExit() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <ArticleStructuredData title={title} description={description} path={path} published={published} image={socialImage} />
      <SiteHeader />
      <ArticleHero
        category="TSA EXIT READINESS · 4 MIN READ"
        title={title}
        description="In a global carve-out, even a country with five laptops needs a workable repair or replacement plan."
        date="December 5, 2026"
        image="/insights/editorial-line-tsa-evidence-transparent.png"
        imageAlt="Illustration of evidence-based TSA exit readiness"
      />
      <ArticleTakeaway>
        <p>Make device support a country-level TSA exit criterion. Confirm who will repair or replace a failed laptop for each receiving entity, and test the support path in a small market before signing off.</p>
      </ArticleTakeaway>
      <ArticleBody>
        <p className="article-lead">A couple of years ago, I was part of a large carve-out where an enterprise was split into three companies. One of the workstreams was end-user computing. The team had to move users and devices into their new environments and make sure those users could still get help after the transition services agreement (TSA) ended.</p>
        <p>Out of roughly 70,000 devices, about 5,000 were spread across around 100 countries. In some countries, there were only a handful of laptops.</p>
        <p>The equipment manufacturer was also the support provider. It chose to discontinue support in some of those low-volume markets. I could see why. Supporting a few laptops across several countries is a very different proposition from supporting thousands in one market.</p>
        <p>The program found out late. The team had to scramble to find local providers in some countries and regional providers that could cover several others, all while trying to keep the TSA exit on schedule.</p>
        <p>Looking back, there was a simple question we could have asked much earlier.</p>
        <p><strong>If a laptop fails the day after TSA exit, who will fix or replace it in that country?</strong></p>
        <h2>The device count hid the real work</h2>
        <p>At the program level, 5,000 devices out of 70,000 can look like a manageable part of the scope. Spread those devices across around 100 countries and the work looks very different. Each country needs a workable support arrangement, even if it has only five laptops.</p>
        <p>A user may be able to call a global help desk and get a ticket opened. The practical question is what happens next. Can someone repair the laptop locally? Can a replacement be shipped to that location? How long will it take? Who pays for it, and who follows up if it gets stuck?</p>
        <p>For the program, a country with five laptops is a small line on the tracker. For the person whose laptop stops working, it may be the only device they have to do their job. That is the level at which support readiness has to be tested.</p>
        <h2>What the team could have checked earlier</h2>
        <p>I would start with the device inventory and sit down with procurement and the vendor well before the exit date. Take the actual country list, the expected device counts after the split, and the legal entity that will receive the service. Then work through four questions.</p>
        <h3>1. Which countries will the vendor support after the split?</h3>
        <p>Ask the vendor to confirm coverage in writing for each country and the relevant new entity. Check which services are included, such as remote support, on-site repair, parts and replacement. Ask whether there are minimum volumes or other conditions. The current coverage tells you how the original enterprise is supported. You need the vendor’s answer for the companies and volumes that will exist after the split.</p>
        <h3>2. Where do we need another provider?</h3>
        <p>Put every country with declined or unconfirmed coverage on the exception list early. Some can be grouped under a regional provider. Others may need a local arrangement. Before counting a country as covered, check the actual delivery model. A regional contract may cover the country by name while parts or replacement devices still have to cross a border. The team needs to know whether that turnaround works for the people at the site.</p>
        <h3>3. How long will it take to put that support in place?</h3>
        <p>Finding a provider is one step. Procurement may still need to onboard the supplier, agree pricing and service levels, and get the right entity on the contract. The help desk then needs to know how to route a ticket to that provider. Give each uncovered country an owner and a date by which support has to be operational. Work backward from the TSA exit date using the actual lead times.</p>
        <h3>4. Can a user get help through the new process?</h3>
        <p>Before signing off, pick one of the smaller markets and walk through a failed laptop scenario. Have the help desk show where the ticket goes. Ask the provider to confirm the site, who will take the call, and how a repair or replacement would be arranged. If the site needs a spare laptop to cover the expected turnaround, confirm that it is there and ready to use. A short walkthrough can surface gaps while the team still has time to act.</p>
        <h2>Put country-level coverage into the exit criteria</h2>
        <p>I’d keep this in the same place the team tracks TSA exit readiness. For each country, record the device count, the receiving entity, the confirmed provider, the repair or replacement process, the expected turnaround, and the owner of any open gap.</p>
        <p>Then use that information in the exit decision. If coverage is unresolved in a country, leadership should know how many users are affected, how long they could be without a device, and what interim arrangement is in place. That gives the program something concrete to act on while there is still time to do it.</p>
        <p>On my next carve-out, I’d ask for the country-by-country support review as soon as we have a credible view of how the device population will split. I’d start with the smallest markets. Those are the ones most easily missed in a global support conversation, and they may take the longest to sort out.</p>
      </ArticleBody>
      <RelatedInsights current={slug} productHref="/solutions/tsa-management-exit" productLabel="Explore TSA management and exit" />
      <ArticleCta eyebrow="TSA EXIT READINESS" title="Make post-exit support part of the exit decision." />
      <SiteFooter theme="dark" />
    </main>
  );
}
