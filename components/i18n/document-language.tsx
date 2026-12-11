"use client";

import { useLayoutEffect, type ReactNode } from "react";
import { localeHtmlLang, type Locale } from "@/lib/i18n/config";

export function DocumentLanguage({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  useLayoutEffect(() => {
    document.documentElement.lang = localeHtmlLang[locale];
  }, [locale]);

  return children;
}
