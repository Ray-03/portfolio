import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PhoneCharacterCredit } from "@/components/portfolio/phone-character-credit";
import { SiteShell } from "@/components/portfolio/site-shell";
import { WorkArticle } from "@/components/portfolio/work-article";
import { hasLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { composeWork } from "@/lib/portfolio/compose-work";
import { isWorkSlug, portfolioBuildSlug, workPath, workSlugs } from "@/lib/portfolio/work-slugs";
import {
  buildWorkJsonLd,
  getLanguageAlternates,
  getSiteUrl,
  getWorkUrl,
  ogLocale,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    workSlugs.map((slug) => ({ lang, slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata(
  { params }: PageProps<"/[lang]/work/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isWorkSlug(slug)) return {};

  const dict = await getDictionary(lang);
  const work = slug === "trainge" ? dict.portfolio.traingeWork : dict.portfolio.projects[slug];
  const siteUrl = getSiteUrl();
  const pageUrl = getWorkUrl(lang, slug, siteUrl);
  const title = `${work.name} | ${siteConfig.name}`;
  const inherited = await parent;

  return {
    title,
    description: work.description,
    alternates: {
      canonical: pageUrl,
      languages: getLanguageAlternates(siteUrl, workPath(slug)),
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      title,
      description: work.description,
      locale: ogLocale[lang],
      alternateLocale: locales
        .filter((locale) => locale !== lang)
        .map((locale) => ogLocale[locale]),
      siteName: `${siteConfig.name} Portfolio`,
      images: inherited.openGraph?.images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: work.description,
      images: inherited.twitter?.images ?? inherited.openGraph?.images,
    },
  };
}

export default async function WorkPage({
  params,
}: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isWorkSlug(slug)) notFound();

  const dict = await getDictionary(lang);
  const work = composeWork(dict, lang, slug);
  const { originalImageLabel, closeScreenshotLabel } = dict.portfolio;
  const screenshotLabels = { originalImageLabel, closeScreenshotLabel };

  return (
    <SiteShell
      downloadCvLabel={dict.about.downloadCv}
      footerCredits={
        slug === portfolioBuildSlug ? (
          <p className="basis-full text-xs leading-relaxed">
            <PhoneCharacterCredit />
          </p>
        ) : undefined
      }
    >
      <JsonLd
        data={buildWorkJsonLd({
          locale: lang,
          slug,
          name: work.name,
          description: work.description,
        })}
      />
      <WorkArticle content={work} lang={lang === "zh" ? "zh-Hant" : undefined} screenshotLabels={screenshotLabels} />
    </SiteShell>
  );
}
