import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { WorkArticleMedia } from "@/components/portfolio/work-article-media";
import { WorkArticleScrollStack } from "@/components/portfolio/work-article-scroll-stack";
import { WorkArticleShowcase } from "@/components/portfolio/work-article-showcase";
import type { WorkContent, WorkMedia, WorkSection } from "@/lib/portfolio/types";

function WorkDetail({
  section,
  media,
  nested = false,
  hideMediaOnDesktop = false,
}: {
  section: WorkSection;
  media: WorkMedia[];
  nested?: boolean;
  hideMediaOnDesktop?: boolean;
}) {
  const Heading = nested ? "h3" : "h2";
  const headingId = `${section.id}-heading`;
  const sectionMedia = media.filter((image) => image.section === section.id);
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="w-full min-w-0 scroll-mt-8"
    >
      <Heading
        id={headingId}
        className={
          section.feature
            ? "font-heading text-3xl font-medium text-foreground"
            : "font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase"
        }
      >
        {section.label}
      </Heading>
      <WorkArticleMedia
        images={sectionMedia}
        className={hideMediaOnDesktop ? "mt-4 lg:hidden" : "mt-4"}
      />
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-foreground/85">
        {section.body}
      </p>
    </section>
  );
}

export function WorkArticle({ content }: { content: WorkContent }) {
  const features = content.sections.filter((section) => "sections" in section || section.feature);
  const isShowcaseStackSection = (section: WorkSection) =>
    Boolean(
      content.showcaseStack &&
      Object.values(content.showcaseStack).some((image) => image.section === section.id),
    );
  const inlineShowcase = content.media.find(
    (image) => image.src === content.showcase?.src && !image.section,
  );

  return (
    <article
      className={
        content.showcase
          ? "grid w-full min-w-0 gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:gap-16"
          : "w-full min-w-0"
      }
    >
      <div className="min-w-0">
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
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/85">
          {content.description}
        </p>
        {inlineShowcase ? (
          <div className="lg:hidden">
            <WorkArticleMedia images={[inlineShowcase]} />
          </div>
        ) : (
          <WorkArticleMedia images={content.media.filter((image) => !image.section)} />
        )}
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">{content.stackLabel}</span>{" "}
          {content.stack}
        </p>
        {features.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-primary">
            {features.map((feature) => (
              <li key={feature.id}>
                <a
                  href={`#${feature.id}`}
                  className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >
                  {feature.label}
                </a>
              </li>
            ))}
          </ul>
        )}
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
        <div className="mt-14 grid min-w-0 gap-10">
          {content.sections.map((section) => "sections" in section ? (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="min-w-0 scroll-mt-8"
            >
              <h2
                id={`${section.id}-heading`}
                className="font-heading text-3xl font-medium text-foreground"
              >
                {section.label}
              </h2>
              <div className="mt-5 grid min-w-0 gap-8">
                {section.sections.map((detail) => (
                  <WorkDetail
                    key={detail.id}
                    section={detail}
                    media={content.media}
                    nested
                    hideMediaOnDesktop={isShowcaseStackSection(detail)}
                  />
                ))}
              </div>
            </section>
          ) : (
            <WorkDetail
              key={section.id}
              section={section}
              media={content.media}
              hideMediaOnDesktop={isShowcaseStackSection(section)}
            />
          ))}
        </div>
        {content.productLink && (
          <div className="mt-10 max-w-xl border-t border-border pt-4">
            <a
              href={content.productLink.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {content.productLink.label}
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {content.productLink.note}
            </p>
          </div>
        )}
      </div>
      {content.showcase && (
        <aside aria-label={`${content.name} preview`} className="hidden min-w-0 lg:block">
          {content.showcaseStack ? (
            <WorkArticleScrollStack
              before={content.showcaseStack.before}
              after={content.showcaseStack.after}
              calendar={content.showcaseStack.calendar}
              agenda={content.showcaseStack.agenda}
            />
          ) : (
            <div className="sticky top-28 pt-8">
              {content.sectionShowcases ? (
                <WorkArticleShowcase
                  fallback={content.showcase}
                  sectionShowcases={content.sectionShowcases}
                />
              ) : (
                <WorkArticleMedia images={[content.showcase]} className="mt-0" />
              )}
            </div>
          )}
        </aside>
      )}
    </article>
  );
}
