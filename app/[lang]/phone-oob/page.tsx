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

export default async function PhoneOobPage({
  params,
}: PageProps<"/[lang]/phone-oob">) {
  if (process.env.NODE_ENV !== "development") notFound();

  const { lang } = await params;
  const { phonePreview } = await getDictionary(lang);
  const { title, viewingAngle, front, side, back, description, loading } = phonePreview;
  return <PhoneOobPreview copy={{ title, viewingAngle, front, side, back, description, loading }} />;
}
