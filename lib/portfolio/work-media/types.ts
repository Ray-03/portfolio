import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkMedia, WorkShowcaseSection } from "@/lib/portfolio/types";

export type WorkMediaAsset = Pick<
  WorkMedia,
  "src" | "width" | "height" | "section"
> & {
  copy: keyof Dictionary["portfolio"]["media"];
};

export type WorkMediaConfig = {
  preview?: WorkMediaAsset;
  article: WorkMediaAsset[];
  sectionShowcases?: Partial<Record<WorkShowcaseSection, WorkMediaAsset>>;
  showcaseStack?: {
    before: WorkMediaAsset;
    after: WorkMediaAsset;
    calendar: WorkMediaAsset;
    agenda: WorkMediaAsset;
  };
};