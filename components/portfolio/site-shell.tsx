import type { ReactNode } from "react";
import { SiteFooter } from "@/components/portfolio/site-footer";

export function SiteShell({
  children,
  downloadCvLabel,
  footerCredits,
}: {
  children: ReactNode;
  downloadCvLabel: string;
  footerCredits?: ReactNode;
}) {
  return (
    <div className="relative z-10 mx-auto flex w-full flex-1 flex-col px-(--site-gutter)">
      <main className="flex-1 pt-8 sm:pt-10">{children}</main>
      <SiteFooter downloadCvLabel={downloadCvLabel}>{footerCredits}</SiteFooter>
    </div>
  );
}
