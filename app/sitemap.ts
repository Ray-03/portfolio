import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { workPath, workSlugs } from "@/lib/portfolio/work-slugs";
import { getLanguageAlternates, getLocaleUrl, getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const paths = ["", ...workSlugs.map(workPath)];

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: getLocaleUrl(locale, siteUrl, path),
      alternates: { languages: getLanguageAlternates(siteUrl, path) },
    })),
  );
}
