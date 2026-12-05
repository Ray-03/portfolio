import { ArrowRight, ArrowUpRight, CalendarHeart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { WorkSummary } from "@/lib/portfolio/types";

export function SelectedWork({ title, works, openProjectLabel, caseStudyLabel }: {
  title: string;
  works: WorkSummary[];
  openProjectLabel: string;
  caseStudyLabel: string;
}) {
  return (
    <section id="selected-work" aria-labelledby="selected-work-heading" tabIndex={-1} className="mt-8 scroll-mt-8">
      <h2 id="selected-work-heading" className="font-heading text-3xl font-medium text-foreground">
        {title}
      </h2>
      <ul className="mt-4 grid gap-2">
        {works.map((work) => (
          <li key={work.href} className="rounded-lg border border-border bg-card/70 hover:border-primary/60">
            <Link
              href={work.productHref ?? work.href}
              prefetch={false}
              aria-label={`${work.productHref ? openProjectLabel : caseStudyLabel} · ${work.name}`}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-lg px-3 py-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary min-[420px]:grid-cols-[auto_minmax(0,1fr)_auto_auto] sm:gap-x-4 sm:px-4"
            >
              {work.logo ? (
                <Image src={work.logo} alt="" width={28} height={28} unoptimized className="row-span-2 size-7 rounded-sm object-contain min-[420px]:row-span-1" />
              ) : (
                <CalendarHeart aria-hidden className="row-span-2 size-7 text-primary min-[420px]:row-span-1" />
              )}
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{work.company}</p>
                <h3 className="mt-0.5 font-heading text-xl leading-tight font-semibold text-foreground group-hover:text-primary">{work.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{work.description}</p>
              </div>
              <dl className="col-start-2 row-start-2 min-w-0 min-[420px]:col-start-3 min-[420px]:row-start-1 min-[420px]:max-w-32 min-[420px]:text-right">
                <dt className="text-xs text-muted-foreground">{work.result.label}</dt>
                <dd className="font-semibold text-primary tabular-nums">{work.result.value}</dd>
              </dl>
              <span aria-hidden className="col-start-3 row-span-2 row-start-1 text-primary min-[420px]:col-start-4 min-[420px]:row-span-1">
                {work.productHref ? <ArrowUpRight className="size-4" /> : <ArrowRight className="size-4" />}
              </span>
            </Link>
            {work.productHref && (
              <div className="flex justify-end border-t border-border/65 px-3 sm:px-4">
                <Link
                  href={work.href}
                  prefetch={false}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-sm text-xs font-medium text-muted-foreground hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {caseStudyLabel}
                  <span className="sr-only"> · {work.name}</span>
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
