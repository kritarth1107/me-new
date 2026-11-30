import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFavicon } from "@/components/site-favicon";
import type { ArticleItem } from "@/data/resume";

export function WritingTimeline({ articles }: { articles: ArticleItem[] }) {
  const featured = articles.slice(0, 6);

  return (
    <div className="flex w-full flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Writing</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Notes from the field</h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">Production lessons on cryptography, storage, and building reliable systems.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {featured.map((article, index) => (
          <Link key={article.slug} href={article.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-52 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:bg-muted/40">
            {article.coverImage ? (
              <img src={article.coverImage} alt="" loading="lazy" className="aspect-[2.2/1] w-full object-cover" />
            ) : (
              <div className="flex aspect-[2.2/1] w-full items-center justify-center bg-gradient-to-br from-muted via-muted/70 to-background"><SiteFavicon href={article.href} className="size-9" /></div>
            )}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2"><span className="font-mono text-foreground/50">0{index + 1}</span><SiteFavicon href={article.href} />{article.publication}</span>
              <time>{article.displayDate}</time>
            </div>
            <h3 className="line-clamp-2 min-h-[3.25rem] text-lg font-semibold leading-snug tracking-tight text-foreground group-hover:underline group-hover:underline-offset-4">{article.title}</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{article.description}</p>
            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">{article.tags.slice(0, 3).map((tag) => <span key={tag} className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium text-muted-foreground">{tag}</span>)}</div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
