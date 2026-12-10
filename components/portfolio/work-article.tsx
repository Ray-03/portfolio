import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { WorkArticleMedia } from "@/components/portfolio/work-article-media";
import { WorkArticleScrollStack } from "@/components/portfolio/work-article-scroll-stack";
import { WorkArticleShowcase } from "@/components/portfolio/work-article-showcase";
import { WorkArticleTabs } from "@/components/portfolio/work-article-tabs";
import type {
  WorkContent,
  WorkMedia,
  WorkSection,
  WorkSectionGroup,
} from "@/lib/portfolio/types";

const articleColumns = "xl:grid-cols-[minmax(0,38rem)_minmax(0,44rem)] xl:justify-between xl:gap-x-10";
const articleProse = "max-w-[38rem] text-base leading-[1.6] text-foreground xl:text-[1.0625rem]";
const projectLinkClass = "inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-primary decoration-primary/50 underline-offset-4 hover:underline hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:underline";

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
  const sectionMedia = media.filter(
    (image) => image.section === (section.mediaSection ?? section.id),
  );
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
            : "font-sans text-sm font-semibold tracking-normal text-foreground"
        }
      >
        {section.label}
      </Heading>
      <p className={`mt-2 ${articleProse}`}>
        {section.body}
      </p>
      <WorkArticleMedia
        images={sectionMedia}
        className={hideMediaOnDesktop ? "mt-4 xl:hidden" : "mt-4"}
      />
    </section>
  );
}

export function WorkArticle({ content }: { content: WorkContent }) {
  const features = content.sections.filter((section) => "sections" in section || section.feature);
  const storyGroups = features.filter(
    (section): section is WorkSectionGroup => "sections" in section,
  );
  const showcaseStack = content.showcaseStack;
  const hasTabbedStories = Boolean(showcaseStack && storyGroups.length > 1);
  const hasSideShowcase = Boolean(content.showcase && !hasTabbedStories);
  const isShowcaseStackSection = (section: WorkSection) =>
    Boolean(
      showcaseStack &&
      Object.values(showcaseStack).some(
        (image) => image.section === (section.mediaSection ?? section.id),
      ),
    );
  const inlineShowcase = content.media.find(
    (image) => image.src === content.showcase?.src && !image.section,
  );
  const introMedia = content.media.filter((image) => !image.section);
  const technologies = content.stack.split(", ");
  const mobileShowcase = inlineShowcase ?? (
    hasSideShowcase && content.showcase && !content.media.some((image) => image.src === content.showcase?.src)
      ? content.showcase
      : undefined
  );

  return (
    <article
      data-work-article
      className={`w-full min-w-0 max-w-[44rem] xl:max-w-[96rem] ${hasSideShowcase ? `grid ${articleColumns}` : ""}`}
    >
      <header className="min-w-0 xl:col-span-full">
        <Link
          href={content.backHref}
          className="font-mono text-[11px] tracking-[0.16em] text-primary uppercase"
        >
          {content.backLabel}
        </Link>
        <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
          {content.company}
        </p>
        <h1 className="mt-2 font-heading text-4xl font-medium leading-[1.05] tracking-[0.03em] hyphens-auto wrap-break-word text-foreground sm:text-5xl">
          {content.name}
        </h1>
        <div className={`mt-5 grid ${articleColumns} xl:grid-rows-[auto_1fr_auto]`}>
          <div className="min-w-0 xl:col-start-1 xl:row-span-2 xl:row-start-1">
            <p className={articleProse}>{content.description}</p>
            {content.roleSummary && (
              <p className={`mt-3 ${articleProse}`}>{content.roleSummary}</p>
            )}
          </div>
          {content.productLink && (
            <div className="mt-6 max-w-xl border-t border-border pt-4 xl:col-start-2 xl:row-start-1 xl:mt-0 xl:border-0 xl:pt-0">
              <a
                href={content.productLink.href}
                target="_blank"
                rel="noopener"
                className={projectLinkClass}
              >
                {content.productLink.label}
                <ArrowUpRight aria-hidden className="size-4 shrink-0" />
              </a>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {content.productLink.note}
              </p>
            </div>
          )}
          <div className="min-w-0 xl:col-start-1 xl:row-start-3">
            {mobileShowcase && (
              <div className={hasSideShowcase ? "xl:hidden" : undefined}>
                <WorkArticleMedia images={[mobileShowcase]} />
              </div>
            )}
            <WorkArticleMedia
              images={introMedia.filter((image) => image !== mobileShowcase)}
            />
          </div>
          <p className={`mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground xl:col-start-2 xl:max-w-sm ${
            content.productLink ? "xl:row-start-2 xl:mt-4" : "xl:row-start-1 xl:mt-0"
          }`}>
            <span className="font-semibold text-foreground xl:mb-1 xl:block">{content.stackLabel}</span>{" "}
            {technologies.map((technology, index) => (
              <span key={technology}>
                <span className="inline-block max-w-full wrap-break-word">
                  {technology}{index < technologies.length - 1 ? "," : ""}
                </span>
                {index < technologies.length - 1 && " "}
              </span>
            ))}
          </p>
        </div>
      </header>
      <div className={`min-w-0 ${!hasSideShowcase && !hasTabbedStories ? "xl:max-w-[44rem]" : ""}`}>
        {features.length > 0 && !hasTabbedStories && (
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
        {showcaseStack && hasTabbedStories ? (
          <WorkArticleTabs
            label={content.name}
            tabs={storyGroups.map(({ id, label }) => ({ id, label }))}
          >
            {storyGroups.map((feature) => {
              const featureMedia = feature.id === "venue-booking"
                ? [showcaseStack.before, showcaseStack.after]
                : feature.id === "room-calendar"
                  ? [showcaseStack.calendar, showcaseStack.agenda]
                  : content.media.filter((image) => feature.sections.some(
                    (detail) => image.section === (detail.mediaSection ?? detail.id),
                  ));

              return (
                <section
                  key={feature.id}
                  id={feature.id}
                  aria-labelledby={`${feature.id}-heading`}
                  className="min-w-0 scroll-mt-8"
                >
                  <h2
                    id={`${feature.id}-heading`}
                    className="font-heading text-3xl font-medium text-foreground"
                  >
                    {feature.label}
                  </h2>
                  {feature.productLink && (
                    <a
                      href={feature.productLink.href}
                      target="_blank"
                      rel="noopener"
                      className={`mt-2 ${projectLinkClass}`}
                    >
                      {feature.productLink.label}
                      <ArrowUpRight aria-hidden className="size-4 shrink-0" />
                    </a>
                  )}
                  <div className={`mt-6 grid min-w-0 ${featureMedia.length > 0 ? articleColumns : ""}`}>
                    <div className="grid min-w-0 content-start gap-7">
                      {feature.sections.map((detail) => (
                        <WorkDetail
                          key={detail.id}
                          section={detail}
                          media={content.media}
                          nested
                          hideMediaOnDesktop={featureMedia.some(
                            (image) => image.section === (detail.mediaSection ?? detail.id),
                          )}
                        />
                      ))}
                    </div>
                    {featureMedia.length > 0 && (
                      <aside aria-label={feature.label} className="hidden min-w-0 xl:block">
                        <WorkArticleMedia
                          images={featureMedia}
                          className={feature.id === "self-training" ? "mt-0 grid-cols-2" : "mt-0"}
                        />
                      </aside>
                    )}
                  </div>
                </section>
              );
            })}
          </WorkArticleTabs>
        ) : (
          <div className="mt-10 grid min-w-0 gap-8">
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
        )}
      </div>
      {content.showcase && !hasTabbedStories && (
        <aside aria-label={`${content.name} preview`} className="hidden min-w-0 xl:block">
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
                <WorkArticleMedia
                  images={[content.showcase]}
                  className="mt-0"
                />
              )}
            </div>
          )}
        </aside>
      )}
    </article>
  );
}
