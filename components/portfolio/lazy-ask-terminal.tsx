"use client";

import dynamic from "next/dynamic";

export const LazyAskTerminal = dynamic(
  () => import("./ask-terminal").then(({ AskTerminal }) => AskTerminal),
  { ssr: false },
);
