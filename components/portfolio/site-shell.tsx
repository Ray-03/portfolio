import type { ReactNode } from "react";
import { AnimusBackdrop } from "@/components/portfolio/animus-backdrop";
import { SiteFooter } from "@/components/portfolio/site-footer";

export function SiteShell({
  children,
  footerCredits,
}: {
  children: ReactNode;
  footerCredits?: ReactNode;
}) {
  return (
    <>
      <AnimusBackdrop />
      <div className="relative z-10 mx-auto flex w-full flex-1 flex-col px-(--site-gutter)">
        <main className="flex-1 pt-8 sm:pt-10">{children}</main>
        <SiteFooter>{footerCredits}</SiteFooter>
      </div>
    </>
  );
}
