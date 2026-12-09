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
    <section id="selected-work" aria-labelledby="selected-work-heading" tabIndex={-1} className="mt-8 scroll-mt-8 @container">
      <h2 id="selected-work-heading" className="font-heading text-3xl font-medium text-foreground">
        {title}
      </h2>
      <ul className="mt-4 columns-1 gap-2 @[44rem]:columns-2 @[44rem]:gap-4">
        {works.map((work) => (
          <li key={work.href} className="mb-2 break-inside-avoid rounded-lg border border-border bg-card/70 hover:border-primary/60 @[44rem]:mb-4">
            <Link
              href={work.href}
              prefetch={false}
              className="group block rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            >
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 px-3 py-3 sm:gap-x-4 sm:px-4">
                {work.logo ? (
                  <Image src={work.logo} alt="" width={28} height={28} unoptimized className="size-7 rounded-sm object-contain" />
                ) : (
                  <CalendarHeart aria-hidden className="size-7 text-primary" />
                )}
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{work.company}</p>
                  <h3 className="mt-0.5 font-heading text-xl leading-tight font-semibold text-foreground group-hover:text-primary">{work.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{work.description}</p>
                  <div className="mt-3 flex items-end justify-between gap-3">
                    {work.result && (
                      <dl className="min-w-0">
                        <dt className="text-xs text-muted-foreground">{work.result.label}</dt>
                        <dd className="font-semibold text-primary tabular-nums">{work.result.value}</dd>
                      </dl>
                    )}
                    <span
                      aria-hidden
                      className="ml-auto inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                    >
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </div>
              </div>
              {work.preview && (
                <figure className="relative isolate overflow-hidden border-t border-border/65 px-3 pt-3 pb-2 sm:px-4">
                  <div aria-hidden className="work-preview-web pointer-events-none absolute inset-0 -z-10" />
                  <Image
                    src={work.preview.src}
                    alt={work.preview.alt}
                    width={work.preview.width}
                    height={work.preview.height}
                    sizes="(min-width: 1024px) min(25vw, 48rem), (min-width: 768px) 56vw, (min-width: 640px) min(90vw, 36rem), calc(100vw - 2.5rem)"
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
