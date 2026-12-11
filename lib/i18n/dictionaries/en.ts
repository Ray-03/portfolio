import { about } from "./en/about";
import { portfolio } from "./en/portfolio";

export const en = {
  meta: {
    title: "Richard Rinaldy | Full-Stack Engineer · React & Next.js",
    description:
      "Full-stack engineer in Tangerang, Indonesia focused on React/Next.js products, API integrations, and data-rich workflows. Explore work in scheduling, lending tools, property analytics, and more.",
  },
  apps: {
    github: "GitHub",
  },
  about,
  portfolio,
  notFound: {
    kicker: "HTTP 404",
    title: "Not Found",
    lead: "The requested URL was not found on this server. No matching route.",
    home: "Home",
    pathLabel: "GET",
  },
  phonePreview: {
    loadingScene: "Loading the 3D scene…",
    unavailable: "The 3D scene is unavailable.",
    title: "3D phone preview",
    viewingAngle: "Viewing angle",
    front: "Front",
    side: "Side",
    back: "Back",
    description: "3D phone and Spider-Man viewed at {angle} degrees.",
    loading: "Loading character…",
  },
  a11y: {
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    language: "Language",
    skipToContent: "Skip to content",
    phoneAnimation: "A 3D phone rotates as Spider-Man emerges from its screen.",
  },
};

export type Dictionary = typeof en;
