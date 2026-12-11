import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type ArticleLinkProps = {
  href: string;
  label: string;
  className?: string;
};

export function WorkBackLink({ href, label, className = "" }: ArticleLinkProps) {
  return (
    <Link
      href={href}
      className={`font-mono text-[11px] tracking-[0.16em] text-primary uppercase ${className}`}
    >
      {label}
    </Link>
  );
}

export function WorkProductLink({ href, label, className = "" }: ArticleLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={`inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-primary ${className}`}
    >
      {label}
      <ArrowUpRight aria-hidden className="size-4 shrink-0" />
    </a>
  );
}
