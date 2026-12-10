import type { WorkMediaConfig } from "./types";

const traingeVenue = {
  src: "/work-media/trainge/venue-booking/trainge-venue.webp",
  width: 1256,
  height: 839,
};

const traingeCourse = {
  src: "/work-media/trainge/course-booking/trainge-course.webp",
  width: 1230,
  height: 300,
  copy: "traingeCourse",
  section: "problem",
} as const;

const traingeVenueAfter = {
  ...traingeVenue,
  copy: "traingeVenueAfter",
  section: "solution",
} as const;

const traingeRoomCalendar = {
  src: "/work-media/trainge/room-calendar/trainge-room.webp",
  width: 1400,
  height: 309,
  copy: "traingeRoom",
  section: "room-calendar",
} as const;

const traingeAgenda = {
  src: "/work-media/trainge/room-calendar/trainge-agenda.webp",
  width: 1400,
  height: 609,
  copy: "traingeAgenda",
  section: "room-calendar",
} as const;

export const traingeMedia = {
  preview: { ...traingeVenue, copy: "traingeVenue" },
  showcaseStack: {
    before: traingeCourse,
    after: traingeVenueAfter,
    calendar: traingeRoomCalendar,
    agenda: traingeAgenda,
  },
  article: [
    traingeCourse,
    traingeVenueAfter,
    traingeRoomCalendar,
    traingeAgenda,
    {
      src: "/work-media/trainge/self-training/muscle-training-selection.webp",
      width: 396,
      height: 828,
      copy: "traingeSelfTrainingSelection",
      section: "self-training-action",
    },
    {
      src: "/work-media/trainge/self-training/training-plan.webp",
      width: 391,
      height: 764,
      copy: "traingeSelfTrainingPlan",
      section: "self-training-action",
    },
  ],
} satisfies WorkMediaConfig;
