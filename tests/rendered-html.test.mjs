import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../out/", import.meta.url);

const expectedPages = [
  "index.html",
  "platform.html",
  "solutions.html",
  "services.html",
  "pricing.html",
  "use-cases.html",
  "ai-capabilities.html",
  "insights.html",
  "insights/acquisition-migration-playbook.html",
  "insights/why-trust-erodes-after-an-ma-deal-closes.html",
  "product-demo.html",
  "insights/application-not-separation-boundary-interface-is.html",
  "insights/exception-list-real-separation-plan.html",
  "book-a-demo.html",
  "guided-trial.html",
  "capabilities/transaction-baseline.html",
  "capabilities/transaction-control.html",
  "capabilities/day-1-readiness.html",
  "capabilities/migration-tsa-exit.html",
  "solutions/divestitures-separations.html",
  "solutions/acquisitions-integrations.html",
  "solutions/day-1-readiness.html",
  "solutions/tsa-management-exit.html",
  "use-cases/serial-acquirers.html",
  "ai-capabilities/human-governed-ai.html",
  "insights/tsa-exit-not-cost-exit.html",
];

test("exports the primary public website routes", async () => {
  await Promise.all(
    expectedPages.map((page) => access(new URL(page, outputRoot))),
  );
  await access(new URL("robots.txt", outputRoot));
  await access(new URL("sitemap.xml", outputRoot));
});

test("exports a complete, branded landing page", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(html, /<title>MergeVista \| M&amp;A Integration, Separation &amp; TSA Execution<\/title>/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.mergevista\.com"\s*\/>/i);
  assert.match(html, /One trusted baseline/i);
  assert.match(html, /Guided Trial/i);
  assert.match(html, /Book a demo/i);
  assert.match(html, /redesign-deal-execution-dashboard-landing\.png/i);
  assert.match(html, /mergevista-tab-icon-v8-32\.png/i);
  assert.match(html, /application\/ld\+json/i);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/i);
});

test("keeps key site navigation consistent across page families", async () => {
  const pages = [
    "platform.html",
    "solutions/divestitures-separations.html",
    "use-cases/serial-acquirers.html",
    "ai-capabilities/human-governed-ai.html",
    "insights/tsa-exit-not-cost-exit.html",
  ];

  for (const page of pages) {
    const html = await readFile(new URL(page, outputRoot), "utf8");
    assert.match(html, /aria-label="Primary navigation"/i, page);
    assert.match(html, /href="\/services"[^>]*>Services/i, page);
    assert.match(html, /href="\/pricing"[^>]*>Pricing/i, page);
    assert.match(html, /href="\/guided-trial"[^>]*>Guided Trial/i, page);
    assert.match(html, /aria-label="Footer navigation"/i, page);
    assert.match(html, /href="\/privacy"/i, page);
    assert.match(html, /href="\/terms"/i, page);
  }
});

test("exports the pricing page with complete SEO signals", async () => {
  const html = await readFile(new URL("pricing.html", outputRoot), "utf8");
  const sitemap = await readFile(new URL("sitemap.xml", outputRoot), "utf8");

  assert.match(html, /<title>M&amp;A Execution Platform Pricing: Per Deal \| MergeVista<\/title>/i);
  assert.match(html, /name="description" content="Understand MergeVista pricing/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.mergevista\.com\/pricing"\s*\/>/i);
  assert.match(html, /property="og:url" content="https:\/\/www\.mergevista\.com\/pricing"/i);
  assert.match(html, /name="robots" content="index, follow/i);
  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /Annual platform subscription/i);
  assert.match(html, /Transaction execution fee/i);
  assert.match(html, /Platform implementation &amp; enablement/i);
  assert.match(html, /One-time per customer/i);
  assert.match(sitemap, /<loc>https:\/\/www\.mergevista\.com\/pricing<\/loc>/i);
});

test("exports the services page with complete SEO signals", async () => {
  const html = await readFile(new URL("services.html", outputRoot), "utf8");
  const sitemap = await readFile(new URL("sitemap.xml", outputRoot), "utf8");

  assert.match(html, /<title>M&amp;A Integration, Separation &amp; TSA Services \| MergeVista<\/title>/i);
  assert.match(html, /name="description" content="Get practitioner support for M&amp;A integrations/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.mergevista\.com\/services"\s*\/>/i);
  assert.match(html, /property="og:url" content="https:\/\/www\.mergevista\.com\/services"/i);
  assert.match(html, /name="robots" content="index, follow/i);
  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /Platform-enabled services/i);
  assert.match(html, /MergeVista platform-enabled services/i);
  assert.match(html, /Transaction Launch/i);
  assert.match(html, /Execution Support/i);
  assert.match(html, /Managed Technology Transition/i);
  assert.match(html, /Expert Advisory/i);
  assert.match(sitemap, /<loc>https:\/\/www\.mergevista\.com\/services<\/loc>/i);
});

const siteOrigin = "https://www.mergevista.com";
const playbookPath = "/insights/acquisition-migration-playbook";
const playbookPdfPath = "/insights/mergevista-acquisition-migration-playbook.pdf";
const extractTags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))]
  .map(([tag]) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)]
    .map(([, key, value]) => [key.toLowerCase(), value])));

const metaValues = (tags, name) => tags
  .filter((tag) => (tag.name ?? tag.property) === name)
  .map((tag) => tag.content);

const linkedData = (html) => [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  .flatMap(([, json]) => {
    const data = JSON.parse(json);
    return data["@graph"] ?? [data];
  });

test("every sitemap page has unique search metadata and a valid social preview", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", outputRoot), "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  const titles = new Set();
  const descriptions = new Set();
  assert.ok(urls.length >= 33);
  assert.equal(new Set(urls).size, urls.length, "duplicate sitemap URL");

  for (const url of urls) {
    const { origin, pathname } = new URL(url);
    assert.equal(origin, siteOrigin);
    assert.doesNotMatch(pathname, /^\/(?:ai-capabilities|capabilities|functional-workstreams|login|solutions|use-cases)(?:\/|$)/);
    const file = pathname === "/" ? "index.html" : `${pathname.slice(1)}.html`;
    const html = await readFile(new URL(file, outputRoot), "utf8");
    const titleTags = [...html.matchAll(/<title>([^<]+)<\/title>/gi)];
    const metadata = extractTags(html, "meta");
    const canonicalLinks = extractTags(html, "link").filter(({ rel }) => rel === "canonical");
    const [description, ...otherDescriptions] = metaValues(metadata, "description");
    assert.equal(titleTags.length, 1, file);
    assert.ok(description && otherDescriptions.length === 0, file);
    assert.ok(!titles.has(titleTags[0][1]), `duplicate title: ${file}`);
    assert.ok(!descriptions.has(description), `duplicate description: ${file}`);
    titles.add(titleTags[0][1]);
    descriptions.add(description);
    assert.deepEqual(canonicalLinks.map(({ href }) => href), [url], file);
    assert.deepEqual(metaValues(metadata, "og:url"), [url], file);
    assert.deepEqual(metaValues(metadata, "og:site_name"), ["MergeVista"], file);
    assert.match(metaValues(metadata, "robots")[0] ?? "", /^index, follow\b/, file);
    assert.deepEqual(metaValues(metadata, "twitter:card"), ["summary_large_image"], file);
    const [image] = metaValues(metadata, "og:image");
    assert.ok(metaValues(metadata, "og:image:alt")[0], file);
    assert.ok(metaValues(metadata, "twitter:image:alt")[0], file);
    const socialUrl = new URL(image);
    assert.equal(socialUrl.origin, siteOrigin, file);
    await access(new URL(socialUrl.pathname.slice(1), outputRoot));
    assert.equal(html.match(/<h1\b/gi)?.length, 1, file);

    const isPlaybook = pathname === playbookPath;
    const isInsight = pathname.startsWith("/insights/") && !isPlaybook;
    if (isPlaybook) {
      const breadcrumb = linkedData(html).find((node) => node["@type"] === "BreadcrumbList");
      assert.deepEqual(breadcrumb?.itemListElement?.map(({ item }) => item), [
        siteOrigin,
        `${siteOrigin}/insights`,
        url,
      ], file);
    }
    if (isInsight || pathname.startsWith("/news/")) {
      const nodes = linkedData(html);
      const article = nodes.find((node) => node["@type"] === (isInsight ? "Article" : "NewsArticle"));
      const breadcrumb = nodes.find((node) => node["@type"] === "BreadcrumbList");
      assert.equal(article?.mainEntityOfPage?.["@id"], url, file);
      assert.deepEqual(metaValues(metadata, "article:published_time"), [article.datePublished], file);
      assert.deepEqual(breadcrumb?.itemListElement?.map(({ item }) => item), [
        siteOrigin,
        `${siteOrigin}/${isInsight ? "insights" : "news"}`,
        url,
      ], file);
    }
  }
});

test("the sign-in page stays out of search, including for Googlebot", async () => {
  const html = await readFile(new URL("login.html", outputRoot), "utf8");
  const metadata = extractTags(html, "meta");
  assert.deepEqual(metaValues(metadata, "robots"), ["noindex, nofollow"]);
  assert.deepEqual(metaValues(metadata, "googlebot"), ["noindex, nofollow"]);
});

test("buyers can contact the team without requesting a demo", async () => {
  const [home, services, contact] = await Promise.all(
    ["index.html", "services.html", "contact.html"].map((file) => readFile(new URL(file, outputRoot), "utf8")),
  );
  assert.match(home, /href="\/book-a-demo"[^>]*>Book a demo/);
  assert.match(home, /href="\/contact#talk-to-us"[^>]*>Talk to our team/);
  assert.match(home, /href="#product-demo"[^>]*>[\s\S]*?Watch the 2-minute demo/);
  assert.match(services, /href="\/contact#talk-to-us"[^>]*>Discuss your transaction/);
  assert.doesNotMatch(services, /href="\/book-a-demo"[^>]*>Discuss your transaction/);
  assert.match(contact, /id="talk-to-us"/);
  assert.match(contact, /href="mailto:hello@mergevista\.com"/);
  assert.match(contact, /No demo required\./);
  const form = contact.match(/<form[^>]*aria-labelledby="contact-message-heading"[^>]*>[\s\S]*?<\/form>/)?.[0];
  assert.ok(form);
  const required = [...extractTags(form, "input"), ...extractTags(form, "textarea")]
    .filter((field) => Object.hasOwn(field, "required"))
    .map((field) => field.name);
  assert.deepEqual(required, ["name", "email", "message"]);
});

test("the buyer-seller trust insight leads the featured stories and preserves its article structure", async () => {
  const articlePath = "/insights/why-trust-erodes-after-an-ma-deal-closes";
  const [insights, article, sitemap] = await Promise.all([
    readFile(new URL("insights.html", outputRoot), "utf8"),
    readFile(new URL(`${articlePath.slice(1)}.html`, outputRoot), "utf8"),
    readFile(new URL("sitemap.xml", outputRoot), "utf8"),
  ]);
  const featured = insights.match(/<section aria-labelledby="featured-stories"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(featured);
  const featuredLinks = extractTags(featured, "a").map(({ href }) => href);
  assert.equal(featuredLinks.length, 3);
  assert.equal(featuredLinks[0], articlePath);
  assert.match(insights, /href="\/insights\/separation-plan-assumes-sme-capacity-does-not-exist"/);
  const body = article.match(/<div\b[^>]*\bdata-article-body(?:="[^"]*"|(?=[ >]))[^>]*>([\s\S]*?)<\/div>/)?.[1];
  assert.ok(body);
  const sectionIds = [...body.matchAll(/<h2\b[^>]*id="([^"]+)"/g)].map(([, id]) => id);
  assert.deepEqual(sectionIds, ["buyer-and-seller-priorities", "finalizing-the-tsa", "data-request-disagreements", "resource-availability", "scope-changes", "governance-before-day-one", "common-view", "preserving-trust"]);
  for (const id of sectionIds) assert.ok(article.includes(`href="#${id}"`));
  assert.deepEqual([...body.matchAll(/<ul\b[^>]*>([\s\S]*?)<\/ul>/g)].map(([, list]) => [...list.matchAll(/<li\b/g)].length), [5, 5, 7]);
  assert.deepEqual(metaValues(extractTags(article, "meta"), "og:image"), [`${siteOrigin}/insights/social-buyer-seller-trust.png`]);
  assert.ok(sitemap.includes(`<loc>${siteOrigin}${articlePath}</loc>`));
});

test("Insights features the playbook above topic filters and offers a direct PDF download", async () => {
  const [insights, playbook, sitemap, pdf] = await Promise.all([
    readFile(new URL("insights.html", outputRoot), "utf8"),
    readFile(new URL(`${playbookPath.slice(1)}.html`, outputRoot), "utf8"),
    readFile(new URL("sitemap.xml", outputRoot), "utf8"),
    readFile(new URL(playbookPdfPath.slice(1), outputRoot)),
  ]);
  const feature = insights.indexOf('id="featured-playbook"');
  const filters = insights.indexOf('aria-label="Filter insights by topic"');
  assert.ok(feature >= 0 && feature < filters);
  assert.match(insights.slice(feature, filters), /href="\/insights\/acquisition-migration-playbook"[^>]*>Explore the playbook/);
  assert.match(insights, /id="featured-stories"/);
  assert.match(playbook, /<a\b[^>]*href="\/insights\/mergevista-acquisition-migration-playbook\.pdf"[^>]*\bdownload(?:=""|(?=[ >]))/);
  assert.match(playbook, /No email required/);
  assert.doesNotMatch(playbook, /<form\b/);
  assert.ok(sitemap.includes(`<loc>${siteOrigin}${playbookPath}</loc>`));
  assert.ok(pdf.subarray(0, 5).equals(Buffer.from("%PDF-")));
  assert.ok(pdf.includes(Buffer.from("/AcroForm")));
});

test("Azure excludes only the playbook PDF from search while leaving the landing page indexable", async () => {
  const [configJson, playbook] = await Promise.all([
    readFile(new URL("staticwebapp.config.json", outputRoot), "utf8"),
    readFile(new URL(`${playbookPath.slice(1)}.html`, outputRoot), "utf8"),
  ]);
  const config = JSON.parse(configJson);
  const robotsHeader = (headers = {}) => Object.entries(headers)
    .find(([name]) => name.toLowerCase() === "x-robots-tag")?.[1];

  assert.equal(robotsHeader(config.globalHeaders), undefined);
  const robotsRoutes = config.routes.filter((rule) => robotsHeader(rule.headers));
  assert.deepEqual(robotsRoutes, [
    { route: playbookPdfPath, headers: { "X-Robots-Tag": "noindex" } },
  ]);
  assert.deepEqual(metaValues(extractTags(playbook, "meta"), "robots"), ["index, follow"]);
});

test("the demo identifies the actual player and uses a local poster", async () => {
  const html = await readFile(new URL("product-demo.html", outputRoot), "utf8");
  const video = linkedData(html).find((node) => node["@type"] === "VideoObject");
  assert.equal(video?.mainEntityOfPage?.["@id"], `${siteOrigin}/product-demo`);
  assert.match(video.embedUrl, /^https:\/\/player\.vimeo\.com\/video\//);
  assert.deepEqual([video.duration, video.contentUrl], ["PT2M22S", undefined]);
  const [poster] = video.thumbnailUrl;
  assert.deepEqual(metaValues(extractTags(html, "meta"), "og:image"), [poster]);
  await access(new URL(new URL(poster).pathname.slice(1), outputRoot));
});
