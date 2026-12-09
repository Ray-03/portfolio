import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { I18nProvider } from "@/components/i18n/i18n-provider";
import { LocaleFontScope } from "@/components/i18n/locale-font-scope";
import { SiteHeader } from "@/components/portfolio/site-header";
import {
  hasLocale,
  localeHtmlLang,
  locales,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  getLanguageAlternates,
  getLocaleUrl,
  getSiteUrl,
  ogLocale,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const dict = await getDictionary(lang);
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: `${siteConfig.name} Portfolio`,
    authors: [{ name: siteConfig.name, url: siteConfig.linkedin }],
    creator: siteConfig.name,
    robots: { index: true, follow: true },
    alternates: {
      canonical: getLocaleUrl(lang, siteUrl),
      languages: getLanguageAlternates(siteUrl),
    },
    openGraph: {
      type: "profile",
      locale: ogLocale[lang],
      alternateLocale: locales
        .filter((item) => item !== lang)
        .map((item) => ogLocale[item]),
      url: getLocaleUrl(lang, siteUrl),
      siteName: `${siteConfig.name} Portfolio`,
      title: dict.meta.title,
      description: dict.meta.description,
      firstName: "Richard",
      lastName: "Rinaldy",
      username: siteConfig.handle,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  const content = (
    <div
      lang={localeHtmlLang[lang]}
      className="relative flex min-h-svh flex-col font-sans [--site-gutter:1.25rem] sm:[--site-gutter:2rem] xl:[--site-gutter:3rem] 2xl:[--site-gutter:4rem]"
    >
      <SiteHeader locale={lang} />
      <div
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col outline-none"
      >
        {children}
      </div>
    </div>
  );

  return (
    <I18nProvider key={lang} locale={lang} dict={dict}>
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-100 -translate-y-16 bg-primary px-4 py-2 text-sm text-primary-foreground transition focus:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {dict.a11y.skipToContent}
      </a>
      <LocaleFontScope locale={lang}>{content}</LocaleFontScope>
    </I18nProvider>
  );
}
