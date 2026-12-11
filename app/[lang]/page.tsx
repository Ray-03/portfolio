import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { HomeView } from "@/components/portfolio/home-view";
import { PhoneCharacterCredit } from "@/components/portfolio/phone-character-credit";
import { SiteShell } from "@/components/portfolio/site-shell";
import { hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { composeHome } from "@/lib/portfolio/compose-home";
import { buildPersonJsonLd } from "@/lib/seo";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <SiteShell
      downloadCvLabel={dict.about.downloadCv}
      footerCredits={
        <p id="asset-credits" className="basis-full text-xs leading-relaxed">
          <PhoneCharacterCredit />
        </p>
      }
    >
      <JsonLd data={buildPersonJsonLd(lang, dict.meta.description)} />
      <HomeView content={composeHome(dict, lang)} />
    </SiteShell>
  );
}
