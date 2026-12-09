import Link from "next/link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ModeToggle } from "@/components/mode-toggle";
import type { Locale } from "@/lib/i18n/config";
import { siteConfig } from "@/lib/site";

export function SiteHeader({ locale }: { locale: Locale }) {
  return (
    <header className="relative z-10 px-(--site-gutter)">
      <div className="flex items-center justify-between gap-4 border-b border-border py-5">
        <Link
          href={`/${locale}`}
          aria-label={`${siteConfig.initials} · ${siteConfig.name}`}
          className="font-heading text-xl font-medium tracking-[0.06em] text-foreground"
        >
          {siteConfig.initials}
        </Link>
        <div className="flex items-center gap-3">
          <LocaleSwitcher />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
