import type { ReactNode } from "react";
import { AnimusBackdrop } from "@/components/portfolio/animus-backdrop";
import { SiteFooter } from "@/components/portfolio/site-footer";

export function SiteShell({
  children,
  footerCredits,
  fullWidth = false,
  staticBackdrop = false,
}: {
  children: ReactNode;
  footerCredits?: ReactNode;
  fullWidth?: boolean;
  staticBackdrop?: boolean;
}) {
  const layout = fullWidth ? "px-(--site-gutter)" : "max-w-6xl px-5 sm:px-8";

  return (
    <>
      {staticBackdrop ? (
        <div aria-hidden className="animus-vignette pointer-events-none absolute inset-0" />
      ) : (
        <AnimusBackdrop />
      )}
      <div className={`relative z-10 mx-auto flex w-full flex-1 flex-col ${layout}`}>
        <main className="flex-1 pt-8 sm:pt-10">{children}</main>
        <SiteFooter>{footerCredits}</SiteFooter>
      </div>
    </>
  );
}
