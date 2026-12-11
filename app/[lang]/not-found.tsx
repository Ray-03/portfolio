import type { Metadata } from "next";
import { headers } from "next/headers";
import { MissingPage } from "@/components/portfolio/missing-page";
import { SiteShell } from "@/components/portfolio/site-shell";
import { getPathLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `404 | ${siteConfig.name}`,
  robots: { index: false, follow: false },
};

export default async function NotFound() {
  const headerList = await headers();
  const pathname = headerList.get("x-pathname") ?? "";
  const locale = getPathLocale(pathname);
  const dict = await getDictionary(locale);

  return (
    <SiteShell downloadCvLabel={dict.about.downloadCv}>
      <MissingPage copy={dict.notFound} locale={locale} pathname={pathname} />
    </SiteShell>
  );
}
