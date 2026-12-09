import type { Metadata } from "next";
import { MissingPage } from "@/components/portfolio/missing-page";
import { SiteHeader } from "@/components/portfolio/site-header";
import { I18nProvider } from "@/components/i18n/i18n-provider";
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
    <I18nProvider locale={defaultLocale} dict={dict}>
      <div className="relative flex min-h-svh flex-col [--site-gutter:1.25rem] sm:[--site-gutter:2rem] xl:[--site-gutter:3rem] 2xl:[--site-gutter:4rem]">
        <SiteHeader locale={defaultLocale} />
        <div id="main-content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          <SiteShell>
            <MissingPage
              content={{
                kicker: dict.notFound.kicker,
                title: dict.notFound.title,
                lead: dict.notFound.lead,
                homeHref: `/${defaultLocale}`,
                homeLabel: dict.notFound.home,
                pathLabel: dict.notFound.pathLabel,
                pathname: "",
              }}
            />
          </SiteShell>
        </div>
      </div>
    </I18nProvider>
  );
}
