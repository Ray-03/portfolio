import type { WorkMediaConfig } from "./types";

const plbMarketView = {
  src: "/work-media/propertylimbrothers-market-view/market-view/plb-market.webp",
  width: 844,
  height: 464,
  copy: "plbMarket",
} as const;

export const propertylimbrothersMarketViewMedia = {
  preview: plbMarketView,
  article: [
    { ...plbMarketView, section: "proof" },
  ],
} satisfies WorkMediaConfig;
