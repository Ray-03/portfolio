import type { Dictionary } from "./en";
import { siteConfig } from "@/lib/site";

export const de: Dictionary = {
  meta: {
    title: "Richard Rinaldy | React- & Next.js-Engineer, Indonesien",
    description:
      "Richard Rinaldy ist React- und Next.js-Engineer in Tangerang. Fallstudien zu Immobilienanalysen, mehrsprachiger SEO und Transaktionssystemen mit hohem Volumen.",
  },
  apps: {
    github: "GitHub",
  },
  about: {
    role: "Full-Stack & Front-End Software Engineer",
    lead: `Von Tangerang aus arbeite ich seit ${siteConfig.careerStartYear} mit Teams in Singapur, Taiwan und Indonesien zusammen. Ich entwickle Produkte mit React und Next.js, skaliere Systeme für hohe Last und steigere den organischen Traffic messbar durch SEO.`,
    hireKicker: "Offen für Vollzeitrollen",
    contactEmail: "E-Mail",
    contactLinkedIn: "LinkedIn",
    skillsLabel: "Skills",
    educationLabel: "Ausbildung",
    education: "Bachelor in Informatik · Binus University",
    skills: {
      frontend: {
        label: "Front-End",
        detail:
          "React · Next.js · TypeScript · Tailwind · Zustand · React Query",
      },
      seo: {
        label: "SEO & i18n",
        detail: "JSON-LD · Merchant Center · Locales · Lighthouse · GTM",
      },
      fullstack: {
        label: "Full-Stack",
        detail: "Node.js · NestJS · Python · REST APIs",
      },
      systems: {
        label: "Systeme",
        detail: "PostgreSQL · Elasticsearch · Ceph · MySQL",
      },
      cloud: {
        label: "Cloud",
        detail: "AWS · GCP · Docker · Cloud Run",
      },
    },
    credentials: [
      {
        label: "Zertifizierung",
        value: "AWS Certified Cloud Practitioner · gültig bis Feb 2029",
      },
      {
        label: "Auszeichnung",
        value: "1. Platz — Start On: Hackathon 2021",
      },
    ],
  },
  chatbot: {
    title: "KI fragen",
    lead: "Öffne eine Terminal-Sitzung mit Richards Assistenten — frag nach Arbeit, Stack oder Interessen wie bei ChatGPT.",
    placeholder: "frag nach Richards Arbeit…",
    send: "enter",
    host: "visitor@richard-rinaldy",
    path: "~/ask",
    prompt: "visitor@richard:~$",
    boot: [
      "Ask AI v1.0 — Portfolio-Assistent für Richard Rinaldy",
      "Antworten basieren nur auf gelieferter Arbeit. Tippe eine Frage oder starte einen Vorschlag.",
    ],
    suggestionsLabel: "# vorgeschlagene Befehle",
    thinking: "denkt…",
    hint: "enter zum Senden · esc zum Stoppen des Streams",
    suggestions: [
      "Was sind Richards wichtigste Front-End-Fähigkeiten?",
      "Wie hat Richard die SEO bei Trainge verbessert?",
      "Welche Hobbys hat Richard außerhalb des Codings?",
    ],
    error:
      "Etwas ist schiefgelaufen — der Assistent ist eventuell noch nicht konfiguriert. Bitte kontaktiere Richard direkt per E-Mail.",
    rateLimit:
      "Zu viele Anfragen aus diesem Netzwerk. Warte eine Minute und frag erneut zu Richards Portfolio.",
    rejected:
      "Anfrage blockiert. Frag nur nach Richards Arbeit, Stack oder Hintergrund.",
    disabled:
      "Ask AI ist gerade pausiert. Per E-Mail oder LinkedIn erreichst du Richard weiterhin.",
    budget:
      "Ask AI hat das heutige Site-Limit erreicht. Schau morgen wieder vorbei oder schreib Richard per E-Mail.",
  },
  portfolio: {
    title: "Erfolge und Projektbeispiele",
    back: "Home",
    stackLabel: "Stack",
    sections: {
      problem: "Problem",
      role: "Rolle",
      solution: "Lösung",
      result: "Ergebnis",
      additionalWork: "Weitere Arbeit bei Shopee",
      proof: "Nachweis",
    },
    projects: [
      {
        name: "Market Capitalization View",
        company: "PropertyLimBrothers · Singapur",
        achievement: "600.000+ Immobiliendaten",
        description:
          "Ich entwickelte ein Dashboard mit React und Next.js, um Immobilienpreise und Trends in Singapur anhand von mehr als 600.000 Transaktionen zu vergleichen.",
        impact: "Recherchezeit der Nutzer um bis zu 30% reduziert.",
        stack: "React.js, Next.js, Data Analytics",
        problem:
          "Analysten verglichen Immobilienpreise in Singapur über verstreute Ansichten, die Recherche dauerte zu lange. Die Marktansicht musste im bestehenden React- und Next.js-Produkt schnell bleiben.",
        role: "Verantwortlich für die Market Capitalization View: Filter, Vergleichsstates und Analysten-Layout. Metriken mit dem Team in Singapur definiert.",
        solution:
          "Ich kombinierte dynamische Diagramme, Filter mit mehreren Kriterien und Preisvergleiche in einer Ansicht. Durch virtualisiertes Rendering zeichnet die Oberfläche nur die gerade benötigten Daten.",
        result: "Recherchezeit der Nutzer um bis zu 30% gesenkt.",
        proof:
          "Für dieses interne Produkt gibt es keine öffentliche URL. Die Zahl oben ist das Ergebnis, das geteilt werden kann.",
      },
      {
        name: "SEO- & i18n-Architektur",
        company: "Trainge · Taiwan",
        achievement: "1.400 → 3.500 indexierte Produkte",
        description:
          "Ich überarbeitete die mehrsprachige SEO in Next.js mit hreflang und JSON-LD und band den Produktfeed an Google Merchant Center an.",
        impact:
          "Die Zahl der indexierten Produkte im Google Merchant Center stieg von etwa 1.400 auf 3.500.",
        stack: "Next.js, JSON-LD, i18n, Tailwind CSS",
        problem:
          "Suche und Produktfeeds waren über Sprachen hinweg schwer auffindbar. Lighthouse SEO lag bei 60, Merchant Center indexierte etwa 1.400 Produkte.",
        role: "Verantwortlich für SEO-Architektur, JSON-LD und i18n-Routing, gemeinsam mit dem Produktteam am dynamischen Terminkalender.",
        solution:
          "Metadata und hreflang neu aufgebaut, JSON-LD ergänzt, Google Merchant Center angebunden und den Kalender in Next.js ausgeliefert.",
        result:
          "Lighthouse SEO von 60 auf 90. Indexierte Produkte von etwa 1.400 auf etwa 3.500.",
        proof:
          "Das sind die messbaren Ergebnisse, die öffentlich geteilt werden können. Weitere Details im Gespräch.",
      },
      {
        name: "High-Scale-Transaktionen & SEO",
        additionalWork: "Für eine Kampagne entwickelte ich das Minispiel Treasure Chest in TypeScript. Durch optimiertes Rendering und Laden der Assets erreichte die Oberfläche 60 FPS.",
        company: "Shopee · Indonesien",
        achievement: "Kampagnen-Minispiel mit 60 FPS",
        description:
          "Ich skalierte die Transaktionsverarbeitung mit dem verteilten Speichersystem Ceph und verbesserte die organische Suche für dasselbe Produkt.",
        impact:
          "Rund 14.000 Vorgänge pro Tag. Der organische Traffic stieg in drei Monaten um 35 %.",
        stack: "Node.js, Python, Ceph, PostgreSQL, Elasticsearch",
        problem:
          "Tägliche Transaktionen mussten bei hohem Volumen zuverlässig bleiben, und die organische Suche war schwach. Lighthouse SEO startete bei 45.",
        role: "Verantwortlich für die Skalierung des Transaktionspfads und die SEO-Verbesserung auf derselben Oberfläche, mit dem Plattformteam bei Storage und Search.",
        solution:
          "Das Transaktionssystem auf Ceph skaliert, PostgreSQL und Elasticsearch je nach Last eingesetzt und dieselbe SEO-Praxis im Front-End angewendet.",
        result:
          "Etwa 14.000 tägliche Operationen blieben zuverlässig. SEO von 45 auf 92, organischer Traffic +35% in 3 Monaten.",
        proof:
          "Diese Arbeit ist kein persönliches öffentliches Repository. Die Zahlen oben sind die Ergebnisse, die geteilt werden können.",
      },
    ],
  },
  notFound: {
    kicker: "HTTP 404",
    title: "Not Found",
    lead: "Die angeforderte URL wurde auf diesem Server nicht gefunden. Keine passende Route.",
    home: "Startseite",
    pathLabel: "GET",
  },
  phonePreview: {
    title: "3D-Smartphone-Vorschau",
    viewingAngle: "Blickwinkel",
    front: "Vorne",
    side: "Seitlich",
    back: "Hinten",
    description: "3D-Smartphone und Counter-Strike-Figur aus einem Winkel von {angle} Grad.",
    loading: "Figur wird geladen…",
  },
  a11y: {
    switchToLight: "Zum hellen Modus wechseln",
    switchToDark: "Zum dunklen Modus wechseln",
    language: "Sprache",
    skipToContent: "Zum Inhalt springen",
    phoneAnimation: "Ein 3D-Smartphone dreht sich. Eine Counter-Strike-Figur tritt aus dem Bildschirm hervor, danach bewegt sich ein Projektil nach links.",
    sendQuestion: "Frage senden (Enter)",
    stopResponse: "Antwort stoppen (Esc)",
  },
};
