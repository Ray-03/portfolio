import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkMedia } from "@/lib/portfolio/types";

export type WorkMediaAsset = Pick<
  WorkMedia,
  "src" | "width" | "height" | "section"
> & {
  copy: keyof Dictionary["portfolio"]["media"];
};

export type WorkMediaConfig = {
  preview?: WorkMediaAsset;
  article: WorkMediaAsset[];
};
