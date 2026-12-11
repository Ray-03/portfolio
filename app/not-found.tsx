import type { Metadata } from "next";
import { MissingPage } from "@/components/portfolio/missing-page";
import { SiteFrame } from "@/components/portfolio/site-frame";
import { DocumentLanguage } from "@/components/i18n/document-language";
import { SiteShell } from "@/components/portfolio/site-shell";
import { defaultLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `404 | ${siteConfig.name}`,
  robots: { index: false, follow: false },
};

export default async function RootNotFound() {
  const dict = await getDictionary(defaultLocale);

  return (
    <DocumentLanguage locale={defaultLocale}>
      <SiteFrame locale={defaultLocale} labels={dict.a11y}>
        <SiteShell downloadCvLabel={dict.about.downloadCv}>
          <MissingPage copy={dict.notFound} locale={defaultLocale} />
        </SiteShell>
      </SiteFrame>
    </DocumentLanguage>
  );
}
