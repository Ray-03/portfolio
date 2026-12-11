import type { ReactNode } from "react";
import { SiteHeader } from "@/components/portfolio/site-header";
import { localeHtmlLang, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export function SiteFrame({
  children,
  locale,
  labels,
  localized = false,
}: {
  children: ReactNode;
  locale: Locale;
  labels: Dictionary["a11y"];
  localized?: boolean;
}) {
  return (
    <div
      lang={localized ? localeHtmlLang[locale] : undefined}
      className={`relative flex min-h-svh flex-col [--site-content-width:88rem] [--site-gutter:1.25rem] sm:[--site-gutter:2rem] xl:[--site-gutter:3rem] 2xl:[--site-gutter:4rem]${localized ? " font-sans" : ""}`}
    >
      <SiteHeader locale={locale} labels={labels} />
      <div id="main-content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        {children}
      </div>
    </div>
  );
}
