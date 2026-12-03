import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { WorkContent } from "@/lib/portfolio/types";

export function WorkArticle({ content }: { content: WorkContent }) {
  return (
    <article>
      <Link
        href={content.backHref}
        className="font-mono text-[11px] tracking-[0.16em] text-primary uppercase"
      >
        {content.backLabel}
      </Link>
      <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
        {content.company}
      </p>
      <h1 className="mt-2 font-heading text-4xl font-medium leading-[1.05] tracking-[0.03em] text-foreground sm:text-5xl">
        {content.name}
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/85">
        {content.description}
      </p>
      {content.productLink && (
        <a href={content.productLink.href} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          {content.productLink.label}
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      )}
      <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
        {content.stackLabel} {content.stack}
      </p>
      {content.metrics && content.metrics.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {content.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-border bg-card p-4"
            >
              <p className="text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                {metric.label}
              </p>
              <p className="mt-1 text-xl font-medium text-foreground">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      )}
      <div className="mt-14 grid gap-10">
        {content.sections.map((section) => (
          <section key={section.id} aria-labelledby={`${section.id}-heading`}>
            <h2
              id={`${section.id}-heading`}
              className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase"
            >
              {section.label}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/85">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
