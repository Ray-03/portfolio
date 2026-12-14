"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import { useLinkStatus } from "next/link";
import { useEffect, useState } from "react";

export function WorkCardNavigationIcon({ loadingLabel }: { loadingLabel: string }) {
  const { pending } = useLinkStatus();
  const [showLoading, setShowLoading] = useState(false);

  useEffect(() => {
    if (!pending) return;
    const timeout = window.setTimeout(() => setShowLoading(true), 150);
    return () => {
      window.clearTimeout(timeout);
      setShowLoading(false);
    };
  }, [pending]);

  const loading = pending && showLoading;

  return (
    <span className="ml-auto inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
      {loading ? (
        <LoaderCircle aria-hidden className="size-4 motion-safe:animate-spin" />
      ) : (
        <ArrowRight aria-hidden className="size-4" />
      )}
      <span role="status" className="sr-only">{loading ? loadingLabel : ""}</span>
    </span>
  );
}
