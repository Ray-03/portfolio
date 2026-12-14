import { defaultLocale, localeHtmlLang, localePath, locales, type Locale } from "@/lib/i18n/config";
import { workPath, type WorkSlug } from "@/lib/portfolio/work-slugs";
import { siteConfig } from "@/lib/site";

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  id: "id_ID",
  zh: "zh_CN",
  de: "de_DE",
};

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  if (process.env.NODE_ENV === "production") {
    console.warn(
      "NEXT_PUBLIC_SITE_URL is not set; canonical URLs will fall back to localhost.",
    );
  }
  return "http://localhost:3000";
}

export function getLocaleUrl(locale: Locale, siteUrl = getSiteUrl(), path = "") {
  return `${siteUrl}${localePath(locale, path)}`;
}

function getWorkLanguage(locale: Locale) {
  return locale === "zh" ? "zh-Hant" : localeHtmlLang[locale];
}

export function getLanguageAlternates(siteUrl = getSiteUrl(), path = "") {
  const isWorkPage = path.startsWith("/work/");
  return {
    ...Object.fromEntries(
      locales.map((locale) => [
        isWorkPage ? getWorkLanguage(locale) : localeHtmlLang[locale],
        getLocaleUrl(locale, siteUrl, path),
      ]),
    ),
    "x-default": getLocaleUrl(defaultLocale, siteUrl, path),
  };
}

export function getWorkUrl(locale: Locale, slug: WorkSlug, siteUrl = getSiteUrl()) {
  return getLocaleUrl(locale, siteUrl, workPath(slug));
}

export function buildPersonJsonLd(locale: Locale, description: string) {
  const siteUrl = getSiteUrl();
  const pageUrl = getLocaleUrl(locale, siteUrl);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: siteConfig.name,
        url: pageUrl,
        jobTitle: siteConfig.title,
        description,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tangerang",
          addressCountry: "ID",
        },
        sameAs: [siteConfig.github, siteConfig.linkedin],
        knowsAbout: [
          "React",
          "Next.js",
          "TypeScript",
          "SEO",
          "Node.js",
          "Python",
          "AWS",
          "i18n",
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Binus University",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: `${siteConfig.name} Portfolio`,
        url: siteUrl,
        inLanguage: localeHtmlLang[locale],
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile`,
        url: pageUrl,
        inLanguage: localeHtmlLang[locale],
        mainEntity: { "@id": `${siteUrl}/#person` },
        about: { "@id": `${siteUrl}/#person` },
      },
    ],
  };
}

export function buildWorkJsonLd(input: {
  locale: Locale;
  slug: WorkSlug;
  name: string;
  description: string;
}) {
  const siteUrl = getSiteUrl();
  const pageUrl = getWorkUrl(input.locale, input.slug, siteUrl);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${pageUrl}#work`,
    headline: input.name,
    description: input.description,
    url: pageUrl,
    inLanguage: getWorkLanguage(input.locale),
    mainEntityOfPage: pageUrl,
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: siteConfig.name,
      url: getLocaleUrl(defaultLocale, siteUrl),
    },
  };
}
