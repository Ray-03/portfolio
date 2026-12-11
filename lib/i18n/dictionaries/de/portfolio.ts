import type { Dictionary } from "../en";

export const portfolio: Dictionary["portfolio"] = {
  closeScreenshotLabel: "Screenshot schließen",
  originalImageLabel: "Screenshot in Originalgröße ansehen",
  contentsLabel: "Beiträge",
  proofLabels: {
    "wedding-rsvp": "Vorschau der Einladung",
  },
  productLinks: {
    trainge: {
      label: "Trainge besuchen",
      note: "Offizielle Website für Taiwan in traditionellem Chinesisch.",
    },
    "wedding-rsvp": {
      label: "Einladungsseite öffnen",
      note: "Für die vollständige Rückmeldung ist eine persönliche Einladung erforderlich.",
    },
  },
  traingeWork: {
    name: "Ein besseres Fitness-Erlebnis bei Trainge entwickeln",
    description:
      "Meine Frontend-Arbeit umfasste Buchungen und Terminplanung, Fitnesstracking, mehrsprachige Auffindbarkeit und Entwicklungsabläufe. Mein Schwerpunkt lag auf technischer SEO, Frontend-Performance und Produktfunktionen für Fitness und Wohlbefinden.",
    labels: {
      problem: "Ausgangslage",
      approach: "Technischer Ansatz",
      outcome: "Ergebnis",
      testing: "Tests & Validierung",
    },
    details: {
      role: { label: "Rolle", value: "Frontend Engineer" },
      industry: { label: "Branche", value: "Fitness & Wellness" },
      focus: { label: "Schwerpunkt", value: "Produktentwicklung & technische SEO" },
      platform: { label: "Plattform", value: "Webanwendung" },
    },
    calendarLink: "Trainge-Kalender öffnen",
    selfTrainingLink: "Selbsttraining bei Trainge öffnen",
    bookingEvidence:
      "Beide Screenshots verwenden Beispieldaten. Sie zeigen den früheren Ablauf für Kursbuchungen und ein Beispiel für die überarbeitete Buchung von Sportstätten.",
    contributions: {
      "venue-booking": {
        heading: "Verfügbarkeit & Buchungsabschluss",
        problem:
          "Kunden konnten bereits belegte Kurse, Trainertermine oder Sportstätten auswählen. Erst beim Checkout erfuhren sie von Konflikten und mussten erneut auswählen.",
        approach: [
          "Ich verantwortete die Frontend-Umsetzung der Verfügbarkeitsanzeige. Ich baute einen MVP, überarbeitete ihn nach technischen und gestalterischen Reviews und stimmte die API-Anforderungen mit dem Backend-Team ab.",
          "Ich sperrte belegte Zeitfenster und führte eine Mehrfachauswahl für Kurstermine ein.",
        ],
        outcome: [
          "Kunden können freie Termine direkt im Kalender erkennen und mehrere Einheiten vor dem Checkout auswählen.",
        ],
        testing:
          "Vor der Veröffentlichung prüfte ich den Buchungsablauf mit Cypress-End-to-End-Tests.",
      },
      "room-calendar": {
        heading: "Kalender & Ressourcenplanung",
        problem:
          "Trainer, Kunden und Betreiber hatten keinen gemeinsamen Überblick über Termine. Je nach Sportstätte galten unterschiedliche Kapazitätsgrenzen und Buchungsregeln.",
        approach: [
          "Ich entwickelte Monats-, Wochen-, Tages- und Agendaansichten mit ressourcenspezifischen Buchungsregeln.",
          "Ich setzte Verfügbarkeitsregeln für exklusiv nutzbare Anlagen wie Padelplätze und Kapazitätsregeln für gemeinsam nutzbare Räume wie Yogastudios um.",
        ],
        outcome: [
          "Kunden und Mitarbeitende sehen die Verfügbarkeit in einem gemeinsamen Kalender, der die Regeln der jeweiligen Ressource berücksichtigt.",
        ],
      },
      "body-composition": {
        heading: "Messwerte vernetzter Waagen visualisieren",
        navLabel: "Daten vernetzter Waagen",
        problem:
          "Kunden wollten Veränderungen der Körperzusammensetzung verfolgen, ohne jede Messung manuell eingeben zu müssen.",
        approach: [
          "Ich band Messwerte vernetzter Waagen über vorhandene APIs an und visualisierte den Verlauf von Gewicht, Muskelmasse und weiteren Werten zur Körperzusammensetzung.",
        ],
        outcome: [
          "Kunden können frühere Messwerte ansehen und Veränderungen ihrer Körperzusammensetzung über die Zeit nachvollziehen.",
        ],
      },
      "self-training": {
        heading: "Interaktive Übungsauswahl & Trainingsprotokoll",
        navLabel: "Übungsauswahl & Trainingsprotokoll",
        problem:
          "Selbstständig trainierende Menschen brauchten eine Möglichkeit, passende Übungen zu finden, Trainingspläne anzupassen und ihre Einheiten festzuhalten.",
        approach: [
          "Ich verantwortete den Frontend-Ablauf von der Übungssuche bis zum Trainingsprotokoll.",
          "Ich entwickelte eine interaktive Körperkarte zum Filtern nach Muskelgruppen, eine Oberfläche zur Übungsauswahl und Formulare für Sätze, Wiederholungen und Gewichte.",
        ],
        outcome: [
          "Nutzer können gezielt Übungen auswählen, ihre Pläne anpassen und ihr Training in einem gemeinsamen Ablauf protokollieren.",
        ],
      },
      "technical-seo": {
        heading: "Technische SEO & Internationalisierung",
        problem:
          "Uneinheitliche Überschriften, unvollständige strukturierte Daten und Lokalisierungsprobleme erschwerten die Auffindbarkeit in verschiedenen Sprachen.",
        approach: [
          "Ich verbesserte die Überschriftenhierarchie, strukturierte Daten in JSON-LD, lokalisierte URLs, hreflang-Angaben, interne Links, Robots-Anweisungen, XML-Sitemaps und Feeds für das Google Merchant Center.",
          "Vor der Veröffentlichung prüfte ich die technischen Änderungen mit Cypress-Tests und in der Staging-Umgebung.",
        ],
        outcome: [
          "Die Änderungen verbesserten die technischen Voraussetzungen für mehrsprachige Suchanfragen.",
          "Langfristige Auswirkungen auf organischen Traffic und Rankings ließen sich nicht unabhängig überprüfen.",
        ],
      },
      "developer-experience": {
        heading: "Entwicklungsabläufe & Codequalität",
        problem:
          "Uneinheitliche Formatierung machte Pull Requests unübersichtlicher. Lücken in den lokalen Prüfungen konnten außerdem dazu führen, dass Buildfehler in gemeinsame Branches gelangten.",
        approach: [
          "Ich führte gemeinsame Prettier-Konfigurationen, Lint-Regeln und eine automatische Buildprüfung vor dem Push mit Husky ein.",
          "Die Konfiguration sorgte für eine einheitliche Formatierung und blockierte Pushes, wenn die lokale Buildprüfung auf diesem Weg fehlschlug.",
        ],
        outcome: [
          "Weniger reine Formatänderungen landeten im Review, und das Team konnte Buildfehler früher erkennen.",
        ],
      },
    },
  },
  media: {
    traingeVenue: {
      alt: "Terminübersicht mit Datumsauswahl, buchbaren Zeitfenstern und zwei ausgewählten Zeiten im Warenkorb.",
      caption:
        "Trainge Venue Booking mit Beispieldaten. Nutzer vergleichen verfügbare Zeiten und wählen vor dem Checkout passende Termine.",
    },
    traingeCourse: {
      label: "Vorher · Kursbuchung",
      alt: "Trainge-Kursübersicht mit Datumsauswahl und Buchungsoption für einen Einzeltermin.",
      caption:
        "Kunden erfuhren erst nach dem Hinzufügen zum Warenkorb und dem Checkout-Versuch, dass ein Termin nicht verfügbar war.",
    },
    traingeVenueAfter: {
      label: "Nachher · Raumbuchung",
      alt: "Buchungsübersicht von Trainge mit freien Terminen und zwei ausgewählten Zeiten im Warenkorb.",
      caption:
        "Eine Beispielansicht zeigt freie Zeiten, bevor Kunden einen Termin auswählen und zum Checkout gehen. Die Ansicht zeigt Beispieldaten.",
    },
    traingeRoom: {
      label: "Raumansicht",
      alt: "Raumkalender von Trainge mit nebeneinanderliegenden Buchungen im gleichen Zeitraster.",
      caption: "Tagesansicht des Raumkalenders mit Beispielbuchungen.",
    },
    traingeAgenda: {
      label: "Agendaansicht",
      alt: "Trainge-Kalender mit Datumsauswahl und einer nach Tagen gruppierten Agenda mit Kursen und Abwesenheiten.",
      caption:
        "Die Agenda zeigt Buchungen und gesperrte Zeiten chronologisch.",
    },
    traingeSelfTrainingSelection: {
      label: "Übungsauswahl",
      alt: "Vorder- und Rückansicht des Körpers mit markiertem oberem Rücken und einer ausgewählten Übung samt Zielmuskeln.",
      caption: "Durch Antippen einer Muskelgruppe lässt sich die Übungsliste filtern. Jede Übung zeigt die beanspruchten Muskeln.",
    },
    traingeSelfTrainingPlan: {
      label: "Trainingsplan",
      alt: "Trainingsplan mit Übungen, Eingabefeldern für Gewicht und Wiederholungen und einer Schaltfläche zum Hinzufügen eines Satzes.",
      caption: "Vor dem Speichern der Einheit lassen sich Sätze, Gewicht und Wiederholungen pro Übung erfassen.",
    },
    plbMarket: {
      alt: "Historische Immobilientabelle mit Bezirkspreisen, Nachfrageindikatoren und Trendlinien.",
      caption:
        "Archivbild der Market Capitalization View. Die Spalten vergleichen Preise, Nachfrage und Trends nach Bezirken in Singapur.",
    },
    portfolio3d: {
      alt: "Spider-Man kommt aus einem geneigten 3D-Smartphone hervor. Im Display ist das Empire State Building sichtbar.",
      caption:
        "Desktop-Ansicht in Chromium gegen Ende der scrollgesteuerten Drehung.",
    },
    weddingHero: {
      alt: "Hochzeitseinladung mit rosa Blumenstrauß und Eheringen, beschriftet mit 'She said yes.'",
      caption:
        "Love Story — Das Kapitel The Promise der digitalen Hochzeitseinladung.",
    },
    weddingCouple: {
      alt: "Der Bereich The Couple zeigt Bräutigam John Doe und Braut Jane Doe mit ihren Einzelporträts.",
      caption:
        "Das Paar wird mit Fotos und Familienvorstellungen vorgestellt.",
    },
    weddingGallery1: {
      alt: "Hochzeitsfoto: Ein Brautstrauß, gehalten von zwei Händen.",
      caption: "Hochzeitsgalerie — Detail des Brautstraußes.",
    },
    weddingGallery2: {
      alt: "Hochzeitsfoto: Das Paar umarmt sich auf einem Kieselstrand.",
      caption: "Hochzeitsgalerie — Paar am Meer.",
    },
    weddingGallery3: {
      alt: "Hochzeitsfoto: Nahaufnahme des Händchenhaltens des Paares.",
      caption: "Hochzeitsgalerie — Händchenhalten.",
    },
    weddingGallery4: {
      alt: "Hochzeitsfoto: Das Paar läuft unter Konfetti mit Brautjungfern.",
      caption: "Hochzeitsgalerie — Konfettifeier.",
    },
    weddingGallery5: {
      alt: "Hochzeitsfoto: Ein uniformierter Beamter begleitet die Braut.",
      caption: "Hochzeitsgalerie — Hochzeitszug.",
    },
    weddingGallery6: {
      alt: "Hochzeitsfoto: Das Paar unter einem Schleier mit Gebäude im Hintergrund.",
      caption: "Hochzeitsgalerie — Schleierporträt.",
    },
    weddingCountdown: {
      alt: "Countdown-Timer zeigt Tage, Stunden, Minuten und Sekunden bis zur Hochzeit.",
      caption: "The Celebration — Countdown zum großen Tag.",
    },
    weddingLocation: {
      alt: "Event-Ort-Bildschirm mit Livestream und Empfangsdetails von Ayana Bali.",
      caption: "Event-Ort — Livestream und Zeremonieort.",
    },
    weddingGuestbook: {
      alt: "Digitales Gästebuch mit Name, Nachricht und RSVP-Teilnahmeoptionen.",
      caption: "Gästebuch — RSVP-Bestätigung und Nachrichtenformular.",
    },
  },
  selectedWork: "Ausgewählte Projekte",
  stackLabel: "Stack:",
  sections: {
    problem:
      "Situation",
    role:
      "Aufgabe",
    solution:
      "Maßnahmen",
    result:
      "Ergebnis",
    proof:
      "Belege",
  },
  projects: {
    "propertylimbrothers-market-view": {
      name: "Immobilienanalyse-Dashboard für Singapur",
      company: "PropertyLimBrothers · Singapur",
      featuredMetric: { label: "Immobilientransaktionen", value: "600.000+" },
      tabLabel: "Market Capitalization View",
      description:
        "Ich entwickelte das Frontend eines Dashboards, mit dem Analysten Singapurs Bezirke anhand von über 600.000 Immobilientransaktionen vergleichen und gefilterte Ansichten teilen konnten.",
      stack:
        "React, TypeScript, Next.js (SSR/ISR), Tailwind CSS, REST-API-Integration",
      metrics: [],
      problem:
        "Immobilienanalysten brauchten eine gemeinsame Ansicht für Preise, Nachfrage und historische Trends in den Bezirken Singapurs.",
      role:
        "In fünf Monaten bei PropertyLimBrothers war ich für interaktive Diagramme, teilbare Filter und die Performance im Browser zuständig. Ich band vorhandene REST-APIs an und unterstützte einzelne Backend-Aufgaben.",
      solution:
        "Ich entwickelte Trenddiagramme und Heatmaps, speicherte die Filter in Next.js-URL-Parametern und virtualisierte die Tabelle, damit der Browser nur sichtbare Zeilen renderte.",
      result:
        "Analysten konnten Bezirke im selben Dashboard vergleichen und eine gefilterte Ansicht über ihren Link wieder öffnen. Der Datenbestand der Plattform umfasste mehr als 600.000 Transaktionen.",
      proof:
        "Das Dashboard wurde inzwischen eingestellt. Der archivierte Screenshot zeigt die ursprüngliche Vergleichstabelle.",
    },
    trainge: {
      name: "Buchung & Terminplanung bei Trainge",
      company: "Trainge · Taiwan",
      description:
        "Ich machte verfügbare Termine bei Trainge vor dem Checkout sichtbar und verbesserte die technische SEO für mehrsprachige Dienstleistungssuchen in Taiwan.",
      stack:
        "React, Next.js, TypeScript, i18next, Zustand, JSON-LD, Bitbucket Pipelines, Jest, Cypress",
    },
    "shopee-scale-and-seo": {
      name: "Kreditverwaltung & Kampagnenspiele",
      company: "Shopee · Indonesien",
      featuredMetric: {
        label: "Einsatzbereich",
        value: "Kredite & Treuhand",
      },
      tabLabel: "Kredite & Treuhand",
      description:
        "Ich entwickelte interne Oberflächen für Kredite und Treuhand bei Shopee und baute das Minispiel Treasure Chest, für das eine Bildrate von 60 FPS gemeldet wurde.",
      stack: "JavaScript, TypeScript, Cocos Creator, MySQL",
      metrics: [
        { label: "Gemeldete Vorgänge im Kreditsystem pro Tag", value: "ca. 14.000" },
        { label: "Gemeldete Bildrate von Treasure Chest", value: "60 FPS" },
      ],
      problem:
        "Das Betriebsteam von Shopee nutzte interne Werkzeuge für Käuferkredite, Verkäuferkredite und Fast Escrow.",
      role:
        "Nach meinen Stationen als Junior Engineer und Game Engineer arbeitete ich als Full Stack Engineer an den Kreditwerkzeugen. Mein Schwerpunkt war das Frontend, ergänzt durch einzelne Backend-Beiträge.",
      solution:
        "Ich entwickelte und pflegte Verwaltungsfunktionen, mit denen das Betriebsteam Kredite und Treuhandvorgänge bearbeitete.",
      result:
        "Die Werkzeuge unterstützten die tägliche Arbeit. Für das gesamte Kreditsystem wurden rund 14.000 Vorgänge pro Tag gemeldet.",
      proof:
        "Die Verwaltungswerkzeuge waren nur intern bei Shopee verfügbar.",
      treasureChest: {
        label: "Treasure Chest",
        story: {
          situation:
            "Shopee bot Treasure Chest als Minispiel für eine Kampagne in der App an.",
          task:
            "Als Game Engineer war ich für die Umsetzung des Spiels und die Optimierung von Rendering und Ladeverhalten zuständig.",
          action:
            "Ich entwickelte Treasure Chest mit Cocos Creator und optimierte das Rendering und das Laden der Assets.",
          result:
            "Treasure Chest lief in der Shopee-App. Für das Spiel wurde eine Bildrate von 60 FPS gemeldet.",
        },
        proof: "Während der Kampagne war das Spiel in der Shopee-App verfügbar.",
      },
    },
    "wedding-rsvp": {
      name: "Hochzeitseinladung & Rückmeldung",
      company: "Persönliches Projekt",
      tabLabel: "Einladung & Rückmeldung",
      description:
        "Ich baute meine digitale Hochzeitseinladung in zwei Wochen. Persönliche Links führten zur passenden Veranstaltung, und eine gemeinsame Rückmeldeliste half mir, die Gästezahl zu planen.",
      stack:
        "React, Tailwind CSS, Firebase Authentication, Cloud Firestore, Vercel",
      metrics: [],
      problem:
        "Wir luden unterschiedliche Gästegruppen zur Feier am Vormittag und am Abend ein. Ich fand keinen passenden Anbieter, und solche Anpassungen waren meist mit Aufpreisen verbunden.",
      role:
        "Der Hochzeitstermin stand fest. Ich setzte mir zwei Wochen, um den Ablauf vom Öffnen der passenden Einladung bis zum Speichern der Rückmeldung zu bauen und zu testen.",
      solution:
        "Ich erstellte persönliche Links für die jeweiligen Veranstaltungen und speicherte Gästeliste und Antworten in Cloud Firestore. Ich nutzte KI zur Codegenerierung, prüfte die Funktionen selbst und testete den Ablauf aus Gästesicht mit Blackbox-Tests.",
      result:
        "Ich konnte Zusagen und Absagen in einer Liste einsehen und damit die Gästezahl für die Hochzeit planen.",
      proof:
        "Die Vorschau zeigt die Gestaltung der Einladung. Gästedaten und Rückmeldungen bleiben privat.",
    },
    "portfolio-3d": {
      name: "Wie ich dieses Portfolio gebaut habe",
      company: "Persönliches Projekt",
      featuredMetric: { label: "Desktop-GLB-Dateien", value: "2,73 MB" },
      tabLabel: "3D-Szene beim Scrollen",
      description:
        "Ich baute für dieses Portfolio eine 3D-Szene, die sich beim Scrollen bewegt. Die Desktop-Modelle belegen zusammen 2,73 MB. Im mobilen Browsertest wurde keine GLB-Datei angefordert.",
      stack:
        "Next.js, React Three Fiber, Three.js, Framer Motion, Meshopt, KTX2",
      metrics: [
        { label: "GLB des Gebäudes", value: "0,99 MB" },
        { label: "GLB-Anfragen im Mobiltest", value: "0" },
      ],
      problem:
        "Beim Drehen des Smartphones sollte das Gebäude räumlich wirken und seine Perspektive ändern. Das vorgerenderte WebP, das ich ausprobierte, war klein und hatte eine feste Perspektive.",
      role:
        "Ich legte die Anforderungen an Perspektive und Clipping fest und entschied, welche 3D-Modelle auf Mobilgeräten geladen werden sollten.",
      solution:
        "Mit KI-Unterstützung verglich ich WebP und GLB und untersuchte Bildausschnitt, Dateigröße und Clipping. Ich wählte ein 3D-Modell mit Meshopt-komprimierter Geometrie und KTX2-Texturen. Für Projekte mit eingeschränktem Zugang wie Trainge und PropertyLimBrothers wählte ich Screenshots und Fallstudien.",
      result:
        "Das Gebäudemodell umfasst 993.612 Byte, alle drei Desktop-Modelle zusammen 2.727.672 Byte. Mobil wird die interaktive 3D-Szene ausgelassen.",
      proof:
        "Ich prüfte in Chromium drei GLB-Anfragen bei 1440 px und keine bei 390 px. Den Bildausschnitt kontrollierte ich in Aufnahmen beim Scrollen in beide Richtungen. Die Größenangaben beziehen sich auf die Modelldateien.",
    },
  },
};
