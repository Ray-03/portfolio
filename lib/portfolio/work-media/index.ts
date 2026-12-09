import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkMedia, WorkShowcaseSection } from "@/lib/portfolio/types";
import type { WorkSlug } from "@/lib/portfolio/work-slugs";
import { portfolio3dMedia } from "./portfolio-3d";
import { propertylimbrothersMarketViewMedia } from "./propertylimbrothers-market-view";
import { shopeeScaleAndSeoMedia } from "./shopee-scale-and-seo";
import { traingeMedia } from "./trainge";
import type { WorkMediaAsset, WorkMediaConfig } from "./types";
import { weddingRsvpMedia } from "./wedding-rsvp";

const mediaBySlug: Record<WorkSlug, WorkMediaConfig> = {
  "propertylimbrothers-market-view": propertylimbrothersMarketViewMedia,
  trainge: traingeMedia,
  "shopee-scale-and-seo": shopeeScaleAndSeoMedia,
  "wedding-rsvp": weddingRsvpMedia,
  "portfolio-3d": portfolio3dMedia,
};

function localizeMedia(dict: Dictionary, asset: WorkMediaAsset): WorkMedia {
  const { copy, ...image } = asset;
  return { ...image, ...dict.portfolio.media[copy] };
}

export function getWorkPreview(
  dict: Dictionary,
  slug: WorkSlug,
): WorkMedia | undefined {
  const asset = mediaBySlug[slug].preview;
  return asset ? localizeMedia(dict, asset) : undefined;
}

export function getWorkArticleMedia(
  dict: Dictionary,
  slug: WorkSlug,
): WorkMedia[] {
  return mediaBySlug[slug].article.map((asset) => localizeMedia(dict, asset));
}

export function getWorkSectionShowcases(
  dict: Dictionary,
  slug: WorkSlug,
): Partial<Record<WorkShowcaseSection, WorkMedia>> | undefined {
  const assets = mediaBySlug[slug].sectionShowcases;
  if (!assets) return undefined;

  const localized: Partial<Record<WorkShowcaseSection, WorkMedia>> = {};
  for (const section of Object.keys(assets) as WorkShowcaseSection[]) {
    const asset = assets[section];
    if (asset) localized[section] = localizeMedia(dict, asset);
  }
  return localized;
}

export function getWorkShowcaseStack(
  dict: Dictionary,
  slug: WorkSlug,
): {
  before: WorkMedia;
  after: WorkMedia;
  calendar: WorkMedia;
  agenda: WorkMedia;
} | undefined {
  const stack = mediaBySlug[slug].showcaseStack;
  if (!stack) return undefined;

  return {
    before: localizeMedia(dict, stack.before),
    after: localizeMedia(dict, stack.after),
    calendar: localizeMedia(dict, stack.calendar),
    agenda: localizeMedia(dict, stack.agenda),
  };
}