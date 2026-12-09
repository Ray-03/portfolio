import type { WorkMediaConfig } from "./types";

const traingeVenue = {
  src: "/work-media/trainge/venue-booking/trainge-venue.webp",
  width: 1256,
  height: 839,
};

export const traingeMedia = {
  preview: { ...traingeVenue, copy: "traingeVenue" },
  article: [
    {
      src: "/work-media/trainge/problem/trainge-course.webp",
      width: 1230,
      height: 300,
      copy: "traingeCourse",
      section: "problem",
    },
    { ...traingeVenue, copy: "traingeVenueAfter", section: "solution" },
    {
      src: "/work-media/trainge/room-calendar/trainge-room.webp",
      width: 1400,
      height: 309,
      copy: "traingeRoom",
      section: "room-calendar",
    },
    {
      src: "/work-media/trainge/room-calendar/trainge-agenda.webp",
      width: 1400,
      height: 609,
      copy: "traingeAgenda",
      section: "room-calendar",
    },
  ],
} satisfies WorkMediaConfig;