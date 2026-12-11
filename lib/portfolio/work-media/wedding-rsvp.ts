import type { WorkMediaConfig } from "./types";

const weddingHero = {
  src: "/work-media/wedding-rsvp/overview/wedding-hero.webp",
  width: 1904,
  height: 912,
  copy: "weddingHero",
} as const;

export const weddingRsvpMedia = {
  preview: weddingHero,
  article: [
    { ...weddingHero, section: "proof" },
    {
      src: "/work-media/wedding-rsvp/overview/wedding-story.webp",
      width: 401,
      height: 823,
      copy: "weddingStory",
      section: "proof",
    },
    {
      src: "/work-media/wedding-rsvp/overview/wedding-calendar.webp",
      width: 392,
      height: 820,
      copy: "weddingCalendar",
      section: "proof",
    },
  ],
} satisfies WorkMediaConfig;
