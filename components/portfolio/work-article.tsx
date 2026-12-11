import { WorkArticleContents } from "@/components/portfolio/work-article-contents";
import { WorkBackLink, WorkProductLink } from "@/components/portfolio/work-article-links";
import { WorkArticleMedia } from "@/components/portfolio/work-article-media";
import type { ScreenshotLabels, WorkBlock, WorkContent } from "@/lib/portfolio/types";

const prose = "max-w-[68ch] text-[0.9375rem] leading-[1.7] text-foreground sm:text-base";
const productLinkClass = "focus-visible:outline-offset-4";

function ContributionText({ id, previousId, label, paragraphs }: WorkBlock) {
  return (
    <div id={id} className={id ? "scroll-mt-6" : undefined}>
      {previousId && (
        <span id={previousId} className="block scroll-mt-6" aria-hidden="true">
          <span id={`${previousId}-heading`} className="block scroll-mt-6" />
        </span>
      )}
      <h3 id={id ? `${id}-heading` : undefined} className="font-sans text-sm leading-snug font-semibold text-foreground">{label}</h3>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className={`mt-2 ${prose}`}>{paragraph}</p>
      ))}
    </div>
  );
}

export function WorkArticle({
  content,
  lang,
  screenshotLabels,
}: {
  content: WorkContent;
  lang?: string;
  screenshotLabels: ScreenshotLabels;
}) {
  const { details, contributions, productLink } = content;
  return (
    <article data-work-article lang={lang} className="mx-auto w-full max-w-(--site-content-width)">
      <header className="grid gap-7 border-b border-border pb-8 lg:grid-cols-2 lg:gap-12 lg:pb-12">
        <div className="min-w-0">
          <WorkBackLink
            href={content.backHref}
            label={content.backLabel}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          />
          <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            {content.company}
          </p>
          <h1 className="mt-2 max-w-[24ch] font-heading text-4xl leading-[1.08] font-medium wrap-anywhere text-foreground sm:text-[2.75rem] xl:text-5xl">
            {content.name}
          </h1>
          <p className={`mt-5 ${prose}`}>{content.description}</p>
          {productLink && (
            <div className="mt-3 max-w-[68ch]">
              <WorkProductLink href={productLink.href} label={productLink.label} className={productLinkClass} />
              <p className="text-sm leading-relaxed text-muted-foreground">{productLink.note}</p>
            </div>
          )}
        </div>
        <dl className="grid min-w-0 content-start gap-3 border-t border-border pt-5 text-sm leading-relaxed lg:mt-8 lg:self-start lg:border-s lg:border-t-0 lg:ps-6 lg:pt-0">
          {details.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[minmax(5rem,0.45fr)_minmax(0,1fr)] gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <dt className="font-semibold wrap-anywhere text-foreground">{label}</dt>
              <dd className="wrap-anywhere text-muted-foreground">{value}</dd>
            </div>
          ))}
          <div className={details.length > 0 ? "mt-2 border-t border-border pt-3" : undefined}>
            <dt className="font-semibold text-foreground">{content.stackLabel}</dt>
            <dd className="mt-1 text-muted-foreground">{content.stack}</dd>
          </div>
        </dl>
      </header>

      <div className="mt-8 grid min-w-0 gap-x-12 xl:grid-cols-[minmax(11rem,13rem)_minmax(0,1fr)]">
        <WorkArticleContents
          label={content.contentsLabel}
          items={contributions.map(({ id, heading, navLabel }) => ({ id, label: navLabel ?? heading }))}
        />
        <div className="min-w-0">
          {contributions.map(({ id, heading, blocks, gallery, productLink }, index) => {
            return (
              <section
                key={id}
                id={id}
                data-work-contribution
                aria-labelledby={`${id}-heading`}
                tabIndex={-1}
                className="min-w-0 scroll-mt-6 border-b border-border py-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:py-10 xl:first:pt-0"
              >
                <div className={gallery ? "min-w-0" : "min-w-0 max-w-[68ch]"}>
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span aria-hidden="true" className="font-mono text-xs tabular-nums text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 id={`${id}-heading`} className="min-w-0 font-heading text-[1.75rem] leading-tight font-medium wrap-anywhere text-foreground sm:text-[2rem]">
                      {heading}
                    </h2>
                  </div>
                  {productLink && (
                    <div className="mt-1">
                      <WorkProductLink {...productLink} className={productLinkClass} />
                    </div>
                  )}
                  <div className={gallery
                    ? "mt-5 grid min-w-0 gap-x-10 gap-y-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
                    : "mt-5"}>
                    <div className="grid min-w-0 content-start gap-5">
                      {blocks.map((block) => (
                        <ContributionText key={block.id ?? block.label} {...block} />
                      ))}
                    </div>
                    {gallery && (
                      <div data-work-gallery className="min-w-0">
                        <WorkArticleMedia
                          images={gallery.images}
                          labels={screenshotLabels}
                          className={gallery.featuredFirst
                            ? "lg:grid-cols-2 [&>figure:first-child]:col-span-full"
                            : gallery.twoColumns ? "max-w-[34rem] sm:grid-cols-2" : ""}
                        />
                        {gallery.note && (
                          <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
                            {gallery.note}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
          <div id="work-contributions-end" aria-hidden="true" className="h-px" />
        </div>
      </div>
    </article>
  );
}
