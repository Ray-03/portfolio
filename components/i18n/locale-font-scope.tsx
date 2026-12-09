"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";

const ChineseFontScope = dynamic(() => import("./chinese-font-scope"));

export function LocaleFontScope({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  if (locale !== "zh") return children;

  return <ChineseFontScope>{children}</ChineseFontScope>;
}
