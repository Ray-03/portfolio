"use client";

import {
  Noto_Sans_SC,
  Noto_Serif_SC,
} from "next/font/google";
import type { ReactNode } from "react";

const notoSerifSc = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: false,
});

const notoSansSc = Noto_Sans_SC({
  variable: "--font-noto-sc",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

export default function ChineseFontScope({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className={`${notoSerifSc.variable} ${notoSansSc.variable} contents`}>
      {children}
    </div>
  );
}
