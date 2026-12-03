import type { ReactNode } from "react";
import { AnimusBackdrop } from "@/components/portfolio/animus-backdrop";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";

export function SiteShell({
  children,
  footerCredits,
  wide = false,
}: {
  children: ReactNode;
  footerCredits?: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="relative min-h-svh">
      <AnimusBackdrop />
      <div className={`relative z-10 mx-auto flex min-h-svh w-full flex-col px-5 sm:px-8 ${wide ? "max-w-[1440px]" : "max-w-6xl"}`}>
        <SiteHeader />
        <main className="flex-1 pt-8 sm:pt-10">{children}</main>
        <SiteFooter>{footerCredits}</SiteFooter>
      </div>
    </div>
  );
}
