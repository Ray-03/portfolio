import type { Dictionary } from "./en";
import { about } from "./de/about";
import { portfolio } from "./de/portfolio";

export const de: Dictionary = {
  meta: {
    title: "Richard Rinaldy | Full-Stack-Entwickler · React & Next.js",
    description:
      "Portfolio von Richard Rinaldy, Full-Stack Engineer in Tangerang. Schwerpunkt auf React/Next.js-Produkten, API-Integrationen und datenreichen Workflows für Buchung, Kreditverwaltung und Immobilienanalyse.",
  },
  apps: {
    github: "GitHub",
  },
  about,
  portfolio,
  notFound: {
    kicker: "HTTP 404",
    title: "Not Found",
    lead: "Die angeforderte URL wurde auf diesem Server nicht gefunden. Keine passende Route.",
    home: "Startseite",
    pathLabel: "GET",
  },
  phonePreview: {
    loadingScene: "3D-Szene wird geladen…",
    unavailable: "Die 3D-Szene ist nicht verfügbar.",
    title: "3D-Smartphone-Vorschau",
    viewingAngle: "Blickwinkel",
    front: "Vorne",
    side: "Seitlich",
    back: "Hinten",
    description:
      "3D-Smartphone und Spider-Man aus einem Winkel von {angle} Grad.",
    loading: "Figur wird geladen…",
  },
  a11y: {
    switchToLight: "Zum hellen Modus wechseln",
    switchToDark: "Zum dunklen Modus wechseln",
    language: "Sprache",
    skipToContent: "Zum Inhalt springen",
    phoneAnimation:
      "Ein 3D-Smartphone dreht sich, während Spider-Man aus dem Display hervortritt.",
  },
};
