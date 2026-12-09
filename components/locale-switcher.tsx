"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/components/i18n/i18n-provider";
import { switchLocale } from "@/components/i18n/locale-transition";
import {
  localeHtmlLang,
  localeLabels,
  localeNames,
  locales,
  type Locale,
} from "@/lib/i18n/config";

/** Reusable mono segmented control for discrete options. */
export function SegmentedControl<T extends string>({
  items,
  value,
  getLabel,
  ariaLabel,
  onChange,
  className,
}: {
  items: readonly T[];
  value: T;
  getLabel: (item: T) => ReactNode;
  ariaLabel: string;
  onChange: (item: T) => void;
  className?: string;
}) {
  return (
    <nav
      aria-label={ariaLabel}
      className={["flex items-center gap-1", className].filter(Boolean).join(" ")}
    >
      {items.map((item) => {
        const active = item === value;
        return (
          <button
            key={item}
            type="button"
            aria-current={active ? "true" : undefined}
            className={[
              "px-1 py-1 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer",
              active
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
            onClick={() => {
              if (item !== value) onChange(item);
            }}
          >
            {getLabel(item)}
          </button>
        );
      })}
    </nav>
  );
}

export function LocaleSwitcher() {
  const { locale, dict } = useI18n();
  const router = useRouter();

  return (
    <SegmentedControl<Locale>
      items={locales}
      value={locale}
      getLabel={(item) => (
        <span lang={localeHtmlLang[item]}>
          {localeLabels[item]}
          {localeLabels[item] !== localeNames[item] && (
            <span className="sr-only normal-case"> {localeNames[item]}</span>
          )}
        </span>
      )}
      ariaLabel={dict.a11y.language}
      onChange={(item) => switchLocale(item, (href) => router.replace(href, { scroll: false }))}
    />
  );
}
