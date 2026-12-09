import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PhoneOobPreview } from "@/components/portfolio/phone-oob-preview";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/phone-oob">): Promise<Metadata> {
  const { lang } = await params;
  const { phonePreview } = await getDictionary(lang);

  return {
    title: phonePreview.title,
    robots: { index: false, follow: false },
  };
}

export default function PhoneOobPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return <PhoneOobPreview />;
}
