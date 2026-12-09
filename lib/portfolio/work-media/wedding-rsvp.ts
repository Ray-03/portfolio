import type { WorkMediaConfig } from "./types";

const weddingHero = {
  src: "/work-media/wedding-rsvp/overview/wedding-hero.webp",
  width: 1920,
  height: 1032,
  copy: "weddingHero",
} as const;

const coupleIntroduction = {
  src: "/work-media/wedding-rsvp/gallery/wedding-couple.webp",
  width: 1904,
  height: 912,
  copy: "weddingCouple",
} as const;

const eventLocation = {
  src: "/work-media/wedding-rsvp/location/wedding-location.webp",
  width: 398,
  height: 819,
  copy: "weddingLocation",
} as const;

const guestbook = {
  src: "/work-media/wedding-rsvp/guestbook/wedding-guestbook.webp",
  width: 399,
  height: 808,
  copy: "weddingGuestbook",
} as const;

export const weddingRsvpMedia = {
  preview: weddingHero,
  sectionShowcases: {
    problem: weddingHero,
    role: coupleIntroduction,
    solution: eventLocation,
    result: guestbook,
    proof: weddingHero,
  },
  article: [
    {
      src: "/work-media/wedding-rsvp/gallery/wedding-gallery-1.webp",
      width: 400,
      height: 400,
      copy: "weddingGallery1",
      section: "proof",
    },
    {
      src: "/work-media/wedding-rsvp/gallery/wedding-gallery-2.webp",
      width: 400,
      height: 400,
      copy: "weddingGallery2",
      section: "proof",
    },
    {
      src: "/work-media/wedding-rsvp/gallery/wedding-gallery-3.webp",
      width: 400,
      height: 400,
      copy: "weddingGallery3",
      section: "proof",
    },
    {
      src: "/work-media/wedding-rsvp/gallery/wedding-gallery-4.webp",
      width: 400,
      height: 400,
      copy: "weddingGallery4",
      section: "proof",
    },
    {
      src: "/work-media/wedding-rsvp/gallery/wedding-gallery-5.webp",
      width: 400,
      height: 400,
      copy: "weddingGallery5",
      section: "proof",
    },
    {
      src: "/work-media/wedding-rsvp/gallery/wedding-gallery-6.webp",
      width: 400,
      height: 400,
      copy: "weddingGallery6",
      section: "proof",
    },
    {
      src: "/work-media/wedding-rsvp/countdown/wedding-countdown.webp",
      width: 400,
      height: 400,
      copy: "weddingCountdown",
      section: "proof",
    },
    {
      src: "/work-media/wedding-rsvp/location/wedding-location.webp",
      width: 398,
      height: 819,
      copy: "weddingLocation",
      section: "proof",
    },
    {
      src: "/work-media/wedding-rsvp/guestbook/wedding-guestbook.webp",
      width: 399,
      height: 808,
      copy: "weddingGuestbook",
      section: "proof",
    },
  ],
} satisfies WorkMediaConfig;