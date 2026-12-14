import { Children, cloneElement, Fragment, isValidElement } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "../components/poc/button";
import { marketingType as typeScale } from "../lib/marketingTypography";
import InsightCover from "./InsightCover";
import { insights } from "./insightsData";

type HeadingProps = { children?: ReactNode; id?: string };
type Section = { id: string; title: string };

function textContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (isValidElement<HeadingProps>(node)) return textContent(node.props.children);
  return Children.toArray(node).map((child) => {
    if (typeof child === "string" || typeof child === "number") return String(child);
    return isValidElement<HeadingProps>(child) ? textContent(child.props.children) : "";
  }).join("");
}

function prepareSections(children: ReactNode) {
  const sections: Section[] = [];
  const usedIds = new Set<string>();

  function visit(nodes: ReactNode): ReactNode {
    return Children.map(nodes, (node) => {
      if (!isValidElement<HeadingProps>(node)) return node;
      if (node.type === "h2") {
        const title = textContent(node.props.children).replace(/\s+/g, " ").trim();
        if (!title) return node;
        const base = node.props.id || title.toLowerCase().normalize("NFKD")
          .replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
        let id = base;
        let suffix = 2;
        while (usedIds.has(id)) id = `${base}-${suffix++}`;
        usedIds.add(id);
        sections.push({ id, title });
        return cloneElement(node, { id });
      }
      if ((typeof node.type === "string" || node.type === Fragment) && node.props.children) {
        return cloneElement(node, {}, visit(node.props.children));
      }
      return node;
    });
  }

  return { body: visit(children), sections };
}

export default function EditorialArticle({
  slug,
  title,
  description,
  date,
  takeaway,
  children,
}: {
  slug: string;
  title: ReactNode;
  description: ReactNode;
  date: ReactNode;
  takeaway: ReactNode;
  children: ReactNode;
}) {
  const story = insights.find(({ href }) => href === `/insights/${slug}`);
  if (!story) throw new Error(`Missing Insights catalog entry for ${slug}`);
  const { body, sections } = prepareSections(children);

  return (
    <article aria-labelledby="article-title">
      <header className="border-b border-zinc-200 bg-[#f6f8fc]">
        <div className="mx-auto max-w-[1232px] px-5 py-7 sm:py-9 lg:px-8 lg:py-12">
          <Link href="/insights" className={`inline-flex min-h-9 items-center gap-2 text-[#1559a6] underline-offset-4 hover:underline ${typeScale.link}`}>
            <ArrowLeft aria-hidden="true" className="size-4" /> Back to Insights
          </Link>
          <div className="mt-4 grid items-center gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)] lg:gap-12">
            <div>
              <p className={`text-[#1559a6] ${typeScale.eyebrow}`}>{story.category}</p>
              <h1 id="article-title" className={`mt-2 max-w-[24ch] text-balance leading-tight ${typeScale.sectionTitle}`}>{title}</h1>
              <p className={`mt-3 max-w-xl text-zinc-600 ${typeScale.lead}`}>{description}</p>
              <p className={`mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-zinc-600 ${typeScale.caption}`}>
                <span>MergeVista Insights</span>
                <span aria-hidden="true">·</span>
                <time dateTime={story.isoDate}>{date}</time>
                <span aria-hidden="true">·</span>
                <span>{story.readTime}</span>
              </p>
            </div>
            <div className="w-full max-w-[24rem] overflow-hidden rounded-lg border border-blue-950/10 md:ml-auto">
              <InsightCover kind={story.cover} />
            </div>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1050px] items-start gap-8 px-5 py-8 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-14 lg:px-8 lg:py-12">
        <div className={`min-w-0 max-w-[72ch] text-zinc-700 ${typeScale.body}`}>
          <aside aria-labelledby="article-takeaway" className="mb-6 rounded-r-lg border-l-2 border-[#1559a6] bg-[#eef4fd] px-4 py-4 sm:px-5">
            <h2 id="article-takeaway" className={`text-[#1559a6] ${typeScale.eyebrow}`}>Key takeaway</h2>
            <div className="mt-2">{takeaway}</div>
          </aside>
          <div
            data-article-body
            className="[&_.article-lead]:text-lg [&_.article-lead]:leading-8 [&_a]:font-medium [&_a]:text-[#1559a6] [&_a]:underline-offset-4 [&_a:hover]:underline [&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-[#1559a6] [&_blockquote]:pl-4 [&_blockquote]:font-medium [&_blockquote]:text-zinc-950 [&_h2]:mt-9 [&_h2]:mb-3 [&_h2]:scroll-mt-24 [&_h2]:text-xl [&_h2]:leading-snug [&_h2]:font-medium [&_h2]:tracking-tight [&_h2]:text-zinc-950 [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:leading-snug [&_h3]:font-medium [&_h3]:text-zinc-950 [&_li]:my-2 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_strong]:font-semibold [&_strong]:text-zinc-950 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6"
          >
            {body}
          </div>
        </div>
        {sections.length > 0 && (
          <nav aria-labelledby="article-contents" className="hidden max-h-[calc(100dvh-7rem)] overflow-y-auto border-l border-zinc-200 pl-4 lg:sticky lg:top-24 lg:block">
            <p id="article-contents" className={`text-[#1559a6] ${typeScale.eyebrow}`}>In this article</p>
            <ul className="mt-3 space-y-3">
              {sections.map(({ id, title: sectionTitle }) => (
                <li key={id}>
                  <a href={`#${id}`} className={`text-zinc-600 underline-offset-4 hover:text-[#1559a6] hover:underline ${typeScale.detail}`}>{sectionTitle}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </article>
  );
}

export function EditorialArticleCta({ eyebrow, title }: { eyebrow?: ReactNode; title: ReactNode }) {
  return (
    <section aria-labelledby="article-next-step" className="mx-auto flex max-w-[1232px] flex-wrap items-center justify-between gap-5 px-5 py-10 lg:px-8 lg:py-12">
      <div>
        {eyebrow && <p className={`mb-2 text-[#1559a6] ${typeScale.eyebrow}`}>{eyebrow}</p>}
        <h2 id="article-next-step" className={`max-w-3xl leading-tight ${typeScale.sectionTitle}`}>{title}</h2>
      </div>
      <Button asChild size="lg">
        <Link href="/book-a-demo">Book a demo <ArrowRight aria-hidden="true" /></Link>
      </Button>
    </section>
  );
}
