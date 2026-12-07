import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkMedia } from "@/lib/portfolio/types";
import type { WorkSlug } from "@/lib/portfolio/work-slugs";

type MediaAsset = Pick<WorkMedia, "src" | "width" | "height" | "section"> & {
  copy: keyof Dictionary["portfolio"]["media"];
};

export const portfolioStill = { src: "/work-media/portfolio-3d.webp", width: 480, height: 480 };
const traingeVenue = { src: "/work-media/trainge-venue.webp", width: 1256, height: 839 };

const gallery: Partial<Record<WorkSlug, { preview?: MediaAsset; article: MediaAsset[] }>> = {
  trainge: {
    preview: { ...traingeVenue, copy: "traingeVenue" },
    article: [
      { src: "/work-media/trainge-course.webp", width: 1230, height: 300, copy: "traingeCourse", section: "problem" },
      { ...traingeVenue, copy: "traingeVenueAfter", section: "solution" },
      { src: "/work-media/trainge-room.webp", width: 1400, height: 309, copy: "traingeRoom", section: "room-calendar" },
      { src: "/work-media/trainge-agenda.webp", width: 1400, height: 609, copy: "traingeAgenda", section: "room-calendar" },
    ],
  },
  "propertylimbrothers-market-view": {
    article: [{ src: "/work-media/plb-market.webp", width: 844, height: 464, copy: "plbMarket" }],
  },
  "portfolio-3d": {
    article: [{ ...portfolioStill, copy: "portfolio3d" }],
  },
  "wedding-rsvp": {
    preview: { src: "/work-media/wedding-hero.webp", width: 800, height: 1000, copy: "weddingHero" },
    article: [
      { src: "/work-media/wedding-couple.webp", width: 800, height: 1000, copy: "weddingCouple", section: "proof" },
      { src: "/work-media/wedding-couple.webp", width: 800, height: 1000, copy: "weddingCouple", section: "proof" },
      { src: "/work-media/wedding-gallery-1.webp", width: 400, height: 400, copy: "weddingGallery1", section: "proof" },
      { src: "/work-media/wedding-gallery-2.webp", width: 400, height: 400, copy: "weddingGallery2", section: "proof" },
      { src: "/work-media/wedding-gallery-3.webp", width: 400, height: 400, copy: "weddingGallery3", section: "proof" },
      { src: "/work-media/wedding-gallery-4.webp", width: 400, height: 400, copy: "weddingGallery4", section: "proof" },
      { src: "/work-media/wedding-gallery-5.webp", width: 400, height: 400, copy: "weddingGallery5", section: "proof" },
      { src: "/work-media/wedding-gallery-6.webp", width: 400, height: 400, copy: "weddingGallery6", section: "proof" },
      { src: "/work-media/wedding-countdown.webp", width: 400, height: 400, copy: "weddingCountdown", section: "proof" },
      { src: "/work-media/wedding-location.webp", width: 400, height: 400, copy: "weddingLocation", section: "proof" },
      { src: "/work-media/wedding-guestbook.webp", width: 400, height: 400, copy: "weddingGuestbook", section: "proof" },
    ],
  },
};

function localizeMedia(dict: Dictionary, asset: MediaAsset): WorkMedia {
  const { copy, ...image } = asset;
  return { ...image, ...dict.portfolio.media[copy] };
}

export function getWorkPreview(dict: Dictionary, slug: WorkSlug): WorkMedia | undefined {
  const asset = gallery[slug]?.preview;
  return asset && localizeMedia(dict, asset);
}

export function getWorkArticleMedia(dict: Dictionary, slug: WorkSlug): WorkMedia[] {
  return gallery[slug]?.article.map((asset) => localizeMedia(dict, asset)) ?? [];
}
