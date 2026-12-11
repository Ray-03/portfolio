import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

export function MissingPage({
  copy,
  locale,
  pathname = "",
}: {
  copy: Dictionary["notFound"];
  locale: Locale;
  pathname?: string;
}) {
  return (
    <article>
      <p className="font-mono text-[11px] tracking-[0.16em] text-primary uppercase">
        {copy.kicker}
      </p>
      <h1 className="mt-4 font-heading text-5xl font-medium tracking-[0.035em] text-foreground">
        {copy.title}
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/80">
        {copy.lead}
      </p>
      {pathname ? (
        <p className="mt-6 font-mono text-xs text-muted-foreground">
          {copy.pathLabel} {pathname}
        </p>
      ) : null}
      <Link
        href={localePath(locale)}
        className="mt-8 inline-block text-sm text-primary underline decoration-primary/30 underline-offset-4"
      >
        {copy.home}
      </Link>
    </article>
  );
}
