"use client";

import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site";
import { useI18n } from "@/components/i18n/i18n-provider";

export function SiteFooter({ children }: { children?: ReactNode }) {
  const { dict } = useI18n();
  return (
    <footer className="mt-20 flex flex-wrap items-baseline justify-between gap-3 border-t border-border py-6 text-sm text-muted-foreground">
      <p>{siteConfig.location}</p>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${siteConfig.email}`}
          target="_blank"
          rel="noopener noreferrer"
          className="select-all text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
        >
          {siteConfig.email}
        </a>
        <a
          href={siteConfig.cv}
          download
          className="text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
        >
          {dict.about.downloadCv}
        </a>
      </div>
      {children}
    </footer>
  );
}
