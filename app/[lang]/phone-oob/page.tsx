import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PhoneOobPreview } from "@/components/portfolio/phone-oob-preview";

export const metadata: Metadata = {
  title: "3D phone preview",
  robots: { index: false, follow: false },
};

export default function PhoneOobPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return <PhoneOobPreview />;
}
