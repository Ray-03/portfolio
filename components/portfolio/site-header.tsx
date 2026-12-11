import Link from "next/link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ModeToggle } from "@/components/mode-toggle";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { siteConfig } from "@/lib/site";

export function SiteHeader({
  locale,
  labels,
}: {
  locale: Locale;
  labels: Pick<Dictionary["a11y"], "language" | "switchToLight" | "switchToDark">;
}) {
  return (
    <header className="relative z-10 px-(--site-gutter)">
      <div className="flex items-center justify-between gap-4 border-b border-border py-5">
        <Link
          href={localePath(locale)}
          aria-label={`${siteConfig.initials} · ${siteConfig.name}`}
          className="font-heading text-xl font-medium tracking-[0.06em] text-foreground"
        >
          {siteConfig.initials}
        </Link>
        <div className="flex items-center gap-3">
          <LocaleSwitcher locale={locale} ariaLabel={labels.language} />
          <ModeToggle lightLabel={labels.switchToLight} darkLabel={labels.switchToDark} />
        </div>
      </div>
    </header>
  );
}
