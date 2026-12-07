import { ArrowRight, CalendarHeart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { WorkSummary } from "@/lib/portfolio/types";

export function SelectedWork({ title, works, portfolioBuild }: {
  title: string;
  works: WorkSummary[];
  portfolioBuild: { href: string; label: string };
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
              href={work.href}
              prefetch={false}
              className="group block rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            >
              <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 px-3 py-3 sm:gap-x-4 sm:px-4">
                {work.logo ? (
                  <Image src={work.logo} alt="" width={28} height={28} unoptimized className="size-7 rounded-sm object-contain" />
                ) : (
                  <CalendarHeart aria-hidden className="size-7 text-primary" />
                )}
                <div className={work.result ? "grid min-w-0 items-center gap-2 min-[420px]:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-4" : "min-w-0"}>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{work.company}</p>
                    <h3 className="mt-0.5 font-heading text-xl leading-tight font-semibold text-foreground group-hover:text-primary">{work.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{work.description}</p>
                  </div>
                  {work.result && (
                    <dl className="min-w-0 min-[420px]:max-w-32 min-[420px]:text-right">
                      <dt className="text-xs text-muted-foreground">{work.result.label}</dt>
                      <dd className="font-semibold text-primary tabular-nums">{work.result.value}</dd>
                    </dl>
                  )}
                </div>
                <span aria-hidden className="text-primary">
                  <ArrowRight className="size-4" />
                </span>
              </div>
              {work.preview && (
                <figure className="relative isolate overflow-hidden border-t border-border/65 px-3 pt-3 pb-2 sm:px-4">
                  <div aria-hidden className="work-preview-web pointer-events-none absolute inset-0 -z-10" />
                  <Image
                    src={work.preview.src}
                    alt={work.preview.alt}
                    width={work.preview.width}
                    height={work.preview.height}
                    unoptimized
                    className="mx-auto h-auto w-full max-w-xl rounded-sm border border-border shadow-sm lg:max-w-3xl"
                  />
                  <figcaption className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-muted-foreground lg:max-w-3xl">
                    {work.preview.caption}
                  </figcaption>
                </figure>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={portfolioBuild.href}
        prefetch={false}
        className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {portfolioBuild.label}
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </section>
  );
}
