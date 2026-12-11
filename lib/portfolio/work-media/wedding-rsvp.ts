import type { WorkMediaConfig } from "./types";

const weddingHero = {
  src: "/work-media/wedding-rsvp/overview/wedding-hero.webp",
  width: 1920,
  height: 912,
  copy: "weddingHero",
} as const;

export const weddingRsvpMedia = {
  preview: weddingHero,
  article: [{ ...weddingHero, section: "proof" }],
} satisfies WorkMediaConfig;
