import type { Dictionary } from '../en'

export const portfolio: Dictionary['portfolio'] = {
  closeScreenshotLabel: 'Screenshot schließen',
  originalImageLabel: 'Screenshot in Originalgröße ansehen',
  contentsLabel: 'Beiträge',
  detailLabels: {
    role: 'Rolle',
    industry: 'Branche',
    focus: 'Schwerpunkt',
    platform: 'Plattform',
    dataset: 'Datensatz',
    projectType: 'Projekttyp',
    scale: 'Umfang',
    development: 'Entwicklung & Tests',
    lendingVolume: 'Gemeldete Vorgänge im Kreditsystem pro Tag',
    gameFrameRate: 'Gemeldete Bildrate von Treasure Chest',
    desktopAssets: 'Desktop-GLB-Dateien',
    buildingAsset: 'GLB des Gebäudes',
    mobileRequests: 'GLB-Anfragen im Mobiltest',
  },
  productLinks: {
    trainge: {
      label: 'Trainge besuchen',
      note: 'Offizielle Website für Taiwan in traditionellem Chinesisch.',
    },
    'wedding-rsvp': {
      label: 'Einladungsseite öffnen',
      note: 'Für die vollständige Rückmeldung ist eine persönliche Einladung erforderlich.',
    },
  },
  traingeWork: {
    name: 'Produktentwicklung & technisches SEO bei Trainge',
    description:
      'Ich verantwortete das Frontend für verfügbarkeitsabhängige Buchungen und entwickelte Kalender für unterschiedliche Buchungs- und Kapazitätsregeln. Außerdem arbeitete ich an Daten vernetzter Gesundheitsgeräte, Trainingsprotokollen, mehrsprachigem SEO und gemeinsamen Entwicklungsstandards.',
    details: {
      role: 'Frontend Engineer',
      industry: 'Fitness & Wellness',
      focus: 'Produktentwicklung & technisches SEO',
      platform: 'Webanwendung',
    },
    calendarLink: 'Trainge-Kalender öffnen',
    selfTrainingLink: 'Selbsttraining bei Trainge öffnen',
    bookingEvidence:
      'Beide Screenshots verwenden Beispieldaten. Sie zeigen den früheren Ablauf für Kursbuchungen und ein Beispiel für die überarbeitete Buchung von Sportstätten.',
    contributions: {
      'venue-booking': {
        heading: 'Buchung mit Verfügbarkeitsprüfung',
        navLabel: 'Buchung',
        problem:
          'Kunden konnten bereits belegte Kurse, Trainertermine oder Sportstätten auswählen. Erst beim Checkout erfuhren sie von Konflikten und mussten erneut auswählen.',
        approach: [
          'Ich verantwortete die Frontend-Umsetzung der Verfügbarkeitsanzeige. Ich baute einen MVP, überarbeitete ihn nach technischen und gestalterischen Reviews und stimmte die API-Anforderungen mit dem Backend-Team ab.',
          'Ich sperrte belegte Zeitfenster und führte eine Mehrfachauswahl für Kurstermine ein.',
        ],
        outcome: [
          'Kunden können freie Termine direkt im Kalender erkennen und mehrere Einheiten vor dem Checkout auswählen.',
        ],
        testing:
          'Vor der Veröffentlichung prüfte ich den Buchungsablauf mit Cypress-End-to-End-Tests.',
      },
      'room-calendar': {
        heading: 'Ressourcenplanung & Kalender',
        navLabel: 'Ressourcenplanung',
        problem:
          'Trainer, Kunden und Betreiber hatten keinen gemeinsamen Überblick über Termine. Je nach Sportstätte galten unterschiedliche Kapazitätsgrenzen und Buchungsregeln.',
        approach: [
          'Ich entwickelte Monats-, Wochen-, Tages- und Agendaansichten mit ressourcenspezifischen Buchungsregeln.',
          'Ich setzte Verfügbarkeitsregeln für exklusiv nutzbare Anlagen wie Padelplätze und Kapazitätsregeln für gemeinsam nutzbare Räume wie Yogastudios um.',
        ],
        outcome: [
          'Kunden und Mitarbeitende sehen die Verfügbarkeit in einem gemeinsamen Kalender, der die Regeln der jeweiligen Ressource berücksichtigt.',
        ],
      },
      'body-composition': {
        heading: 'Vernetzte Gesundheitsdaten & Visualisierung',
        navLabel: 'Gesundheitsdaten',
        problem:
          'Kunden wollten Veränderungen der Körperzusammensetzung verfolgen, ohne jede Messung manuell eingeben zu müssen.',
        approach: [
          'Ich band Messwerte vernetzter Waagen über vorhandene APIs an und visualisierte den Verlauf von Gewicht, Muskelmasse und weiteren Werten zur Körperzusammensetzung.',
        ],
        outcome: [
          'Kunden können frühere Messwerte ansehen und Veränderungen ihrer Körperzusammensetzung über die Zeit nachvollziehen.',
        ],
      },
      'self-training': {
        heading: 'Interaktive Übungsauswahl & Trainingsprotokoll',
        navLabel: 'Übungen & Trainingsprotokoll',
        problem:
          'Selbstständig trainierende Menschen brauchten eine Möglichkeit, passende Übungen zu finden, Trainingspläne anzupassen und ihre Einheiten festzuhalten.',
        approach: [
          'Ich verantwortete den Frontend-Ablauf von der Übungssuche bis zum Trainingsprotokoll.',
          'Ich entwickelte eine interaktive Körperkarte zum Filtern nach Muskelgruppen, eine Oberfläche zur Übungsauswahl und Formulare für Sätze, Wiederholungen und Gewichte.',
        ],
        outcome: [
          'Nutzer können gezielt Übungen auswählen, ihre Pläne anpassen und ihr Training in einem gemeinsamen Ablauf protokollieren.',
        ],
      },
      'technical-seo': {
        heading: 'Technisches SEO & Internationalisierung',
        navLabel: 'Technisches SEO',
        problem:
          'Uneinheitliche Überschriften, unvollständige strukturierte Daten und Lokalisierungsprobleme erschwerten die Auffindbarkeit in verschiedenen Sprachen.',
        approach: [
          'Ich verbesserte die Überschriftenhierarchie, strukturierte Daten in JSON-LD, lokalisierte URLs, hreflang-Angaben, interne Links, Robots-Anweisungen, XML-Sitemaps und Feeds für das Google Merchant Center.',
        ],
        outcome: [
          'Die Änderungen verbesserten die technischen Voraussetzungen für mehrsprachige Suchanfragen.',
          'Langfristige Auswirkungen auf organischen Traffic und Rankings ließen sich nicht unabhängig überprüfen.',
        ],
        testing:
          'Vor der Veröffentlichung prüfte ich die technischen Änderungen mit Cypress-Tests und in der Staging-Umgebung.',
      },
      'developer-experience': {
        heading: 'Entwicklungsabläufe & Codequalität',
        navLabel: 'Entwicklungsabläufe',
        problem:
          'Uneinheitliche Formatierung machte Pull Requests unübersichtlicher. Lücken in den lokalen Prüfungen konnten außerdem dazu führen, dass Buildfehler in gemeinsame Branches gelangten.',
        approach: [
          'Ich führte gemeinsame Prettier-Konfigurationen, Lint-Regeln und eine automatische Buildprüfung vor dem Push mit Husky ein.',
          'Die Konfiguration sorgte für eine einheitliche Formatierung und blockierte Pushes, wenn die lokale Buildprüfung auf diesem Weg fehlschlug.',
        ],
        outcome: [
          'Weniger reine Formatänderungen landeten im Review, und das Team konnte Buildfehler früher erkennen.',
        ],
      },
    },
  },
  media: {
    traingeVenue: {
      alt: 'Terminübersicht mit Datumsauswahl, buchbaren Zeitfenstern und zwei ausgewählten Zeiten im Warenkorb.',
      caption:
        'Trainge Venue Booking mit Beispieldaten. Nutzer vergleichen verfügbare Zeiten und wählen vor dem Checkout passende Termine.',
    },
    traingeCourse: {
      label: 'Frühere Kursbuchung',
      alt: 'Trainge-Kursübersicht mit Datumsauswahl und Buchungsoption für einen Einzeltermin.',
      caption:
        'Kunden erfuhren erst nach dem Hinzufügen zum Warenkorb und dem Checkout-Versuch, dass ein Termin nicht verfügbar war.',
    },
    traingeVenueAfter: {
      label: 'Beispiel der überarbeiteten Raumbuchung',
      alt: 'Buchungsübersicht von Trainge mit freien Terminen und zwei ausgewählten Zeiten im Warenkorb.',
      caption:
        'Eine Beispielansicht zeigt freie Zeiten, bevor Kunden einen Termin auswählen und zum Checkout gehen. Die Ansicht zeigt Beispieldaten.',
    },
    traingeRoom: {
      label: 'Raumansicht',
      alt: 'Raumkalender von Trainge mit nebeneinanderliegenden Buchungen im gleichen Zeitraster.',
      caption: 'Tagesansicht des Raumkalenders mit Beispielbuchungen.',
    },
    traingeAgenda: {
      label: 'Agendaansicht',
      alt: 'Trainge-Kalender mit Datumsauswahl und einer nach Tagen gruppierten Agenda mit Kursen und Abwesenheiten.',
      caption: 'Die Agenda zeigt Buchungen und gesperrte Zeiten chronologisch.',
    },
    traingeSelfTrainingSelection: {
      label: 'Übungsauswahl',
      alt: 'Vorder- und Rückansicht des Körpers mit markiertem oberem Rücken und einer ausgewählten Übung samt Zielmuskeln.',
      caption:
        'Durch Antippen einer Muskelgruppe lässt sich die Übungsliste filtern. Jede Übung zeigt die beanspruchten Muskeln.',
    },
    traingeSelfTrainingPlan: {
      label: 'Trainingsplan',
      alt: 'Trainingsplan mit Übungen, Eingabefeldern für Gewicht und Wiederholungen und einer Schaltfläche zum Hinzufügen eines Satzes.',
      caption:
        'Vor dem Speichern der Einheit lassen sich Sätze, Gewicht und Wiederholungen pro Übung erfassen.',
    },
    plbMarket: {
      alt: 'Historische Immobilientabelle mit Bezirkspreisen, Nachfrageindikatoren und Trendlinien.',
      caption:
        'Archivbild der Market Capitalization View. Die Spalten vergleichen Preise, Nachfrage und Trends nach Bezirken in Singapur.',
    },
    portfolio3d: {
      alt: 'Spider-Man kommt aus einem geneigten 3D-Smartphone hervor. Im Display ist das Empire State Building sichtbar.',
      caption:
        'Desktop-Ansicht in Chromium gegen Ende der scrollgesteuerten Drehung.',
    },
    weddingHero: {
      alt: 'Der Abschnitt The Couple mit Porträts von John Doe und Jane Doe.',
      caption: 'Vorstellung des Paares in der Demo-Einladung.',
    },
    weddingStory: {
      alt: 'Das Kapitel The Promise aus Our Love Story mit einem Foto der Eheringe.',
      caption: 'Die Geschichte des Paares, erzählt in Kapiteln.',
    },
    weddingCalendar: {
      alt: 'Der Abschnitt The Celebration zeigt das Hochzeitsdatum und einen Countdown in Tagen, Stunden, Minuten und Sekunden.',
      caption: 'Hochzeitsdatum und Countdown.',
    },
  },
  selectedWork: 'Ausgewählte Projekte',
  workLoadingLabel: 'Fallstudie wird geladen…',
  stackLabel: 'Technologien',
  sections: {
    problem: 'Ausgangslage',
    context: 'Kontext',
    approach: 'Technischer Ansatz',
    outcome: 'Ergebnis',
    testing: 'Tests & Validierung',
    availability: 'Projektverfügbarkeit',
    demo: 'Öffentliche Demo',
  },
  projects: {
    'propertylimbrothers-market-view': {
      name: 'Immobilienanalyse-Dashboard für Singapur',
      company: 'PropertyLimBrothers · Singapur',
      description:
        'Ich entwickelte das Frontend eines Dashboards, mit dem Analysten Stadtbezirke in Singapur vergleichen, historische Markttrends untersuchen und gefilterte Ansichten teilen konnten. Der Datensatz der Plattform umfasste mehr als 600.000 Immobilientransaktionen.',
      stack:
        'React, TypeScript, Next.js (SSR/ISR), Tailwind CSS, REST-API-Integration',
      featuredMetric: {
        label: 'Immobilientransaktionen',
        value: '600.000+',
      },
      details: {
        role: 'Full-Stack Engineer',
        industry: 'Immobilien & Marktanalyse',
        focus: 'Datenvisualisierung & Frontend-Performance',
        dataset: '600.000+ Immobilientransaktionen',
      },
      narrative: {
        heading: 'Market Capitalization View',
        problem:
          'Immobilienanalysten brauchten eine zentrale Ansicht, um Preise, Nachfrage und historische Markttrends in Singapurs Stadtbezirken zu vergleichen.',
        approach: [
          'Ich entwickelte das Frontend der Marktansicht mit historischen Trenddiagrammen und Heatmaps. Die Daten kamen aus bestehenden REST-APIs.',
          'Ich speicherte die Filter in der URL, damit Analysten Ansichten teilen und mit denselben Einstellungen wieder öffnen konnten. Ich virtualisierte die Ergebnistabelle, sodass der Browser beim Scrollen nur die Zeilen um den sichtbaren Bereich renderte.',
        ],
        outcome: [
          'Analysten konnten die Marktlage in einer Oberfläche vergleichen und konkrete Rechercheansichten per Link wieder öffnen. Die Transaktionszahl bezieht sich auf den gesamten Plattformdatensatz.',
        ],
        availability:
          'Das ursprüngliche Dashboard wurde eingestellt. Der archivierte Screenshot zeigt die umgesetzte Marktvergleichsansicht.',
      },
    },
    trainge: {
      name: 'Buchung & Terminplanung bei Trainge',
      company: 'Trainge · Taiwan',
      description:
        'Ich machte verfügbare Termine bei Trainge vor dem Checkout sichtbar und verbesserte die technische SEO für mehrsprachige Dienstleistungssuchen in Taiwan.',
      stack:
        'React, Next.js, TypeScript, i18next, Zustand, JSON-LD, Bitbucket Pipelines, Jest, Cypress',
    },
    'shopee-scale-and-seo': {
      name: 'Kreditabwicklung & interaktive Kampagnen bei Shopee',
      company: 'Shopee · Indonesien',
      description:
        'Ich entwickelte Frontend-Abläufe für Shopees interne Kredit- und Treuhandwerkzeuge und das Kampagnenspiel Treasure Chest mit Cocos Creator.',
      stack: 'JavaScript, TypeScript, Cocos Creator, MySQL, NestJS',
      featuredMetric: {
        label: 'Einsatzbereich',
        value: 'Kredite & Treuhand',
      },
      details: {
        role: 'Junior Engineer → Game Engineer → Full-Stack Engineer',
        industry: 'E-Commerce & Finanztechnologie',
        focus: 'Kreditabwicklung & interaktive Kampagnen',
        lendingVolume: 'Ca. 14.000',
        gameFrameRate: '60 FPS',
      },
      narrative: {
        heading: 'Kredit- & Treuhandvorgänge',
        navLabel: 'Kredite & Treuhand',
        context:
          'Shopees operative Teams nutzten interne Anwendungen für Käuferkredite, Verkäuferkredite und Treuhandprozesse. Ich begann als Junior Engineer, wurde Game Engineer und arbeitete später als Full-Stack Engineer an den Kredit- und Treuhandwerkzeugen.',
        approach: [
          'Ich entwickelte und pflegte die Frontend-Funktionen, mit denen interne Teams Käuferkredite, Verkäuferkredite und Treuhandprozesse bearbeiteten.',
        ],
        outcome: [
          'Die Anwendungen unterstützten das Tagesgeschäft. Für das gesamte Kreditsystem wurde ein Volumen von rund 14.000 Vorgängen am Tag angegeben.',
        ],
        availability:
          'Der Zugriff auf die Anwendungen war internen Teams von Shopee vorbehalten.',
      },
      treasureChest: {
        heading: 'Treasure Chest – Kampagnenspiel in der App',
        navLabel: 'Treasure Chest',
        context:
          'Treasure Chest war ein Minispiel für eine Kampagne in der Shopee-App.',
        approach: [
          'Als Game Engineer entwickelte ich Treasure Chest mit Cocos Creator und optimierte das Rendering und Laden von Spielressourcen.',
        ],
        outcome: [
          'Shopee veröffentlichte das Spiel im Rahmen einer In-App-Kampagne. Die angegebene Bildrate lag bei 60 FPS.',
        ],
      },
    },
    'wedding-rsvp': {
      name: 'Plattform für personalisierte Hochzeitseinladungen & Rückmeldungen',
      company: 'Persönliches Projekt',
      description:
        'Ich konzipierte und veröffentlichte eine personalisierte Einladungs- und RSVP-Anwendung. Die Gästelinks zeigten den passenden Veranstaltungstermin, und die Rückmeldungen wurden für die Planung der Gästezahl zentral gespeichert.',
      stack:
        'React, Tailwind CSS, Firebase Authentication, Cloud Firestore, Vercel',
      details: {
        role: 'Design & Entwicklung',
        projectType: 'Persönliches Projekt',
        focus: 'Personalisierte Einladungen & Rückmeldungen',
        scale: 'Rund 1.000 Einladungen',
        development: '2 Wochen',
      },
      narrative: {
        heading: 'Personalisierte Einladungen & Rückmeldungen',
        navLabel: 'Einladungen & Rückmeldungen',
        problem:
          'Verschiedene Gästegruppen waren zum Vormittags- oder Abendtermin eingeladen. Jede Gruppe brauchte die passenden Veranstaltungsdetails, und ich wollte alle Rückmeldungen zentral verwalten.',
        approach: [
          'Ich entwarf den Ablauf vom Einladungscover über die Veranstaltungsdetails bis zur Rückmeldung. Der persönliche Link jedes Gastes öffnete die Einladung für seinen Veranstaltungstermin.',
          'Ich speicherte Gästedaten und RSVP-Rückmeldungen in Cloud Firestore, um Zusagen zu prüfen und die Gästezahl zentral zu planen.',
        ],
        outcome: [
          'Die Anwendung unterstützte rund 1.000 Einladungen. Anhand der zentral erfassten Rückmeldungen plante ich die Zahl der Gäste.',
        ],
        testing:
          'Ich testete den Ablauf vom Öffnen eines persönlichen Links bis zum Speichern der RSVP-Rückmeldung. Während der zwei Wochen für Entwicklung und Tests nutzte ich KI als Unterstützung beim Programmieren.',
        demo: 'Die öffentliche Demo nutzt Beispieldaten. Die tatsächlichen Gästedaten und Rückmeldungen bleiben privat.',
      },
    },
    'portfolio-3d': {
      name: 'Entwicklung des 3D-Portfolios mit Scroll-Interaktion',
      company: 'Persönliches Projekt',
      description:
        'Ich baute eine scrollgesteuerte 3D-Szene mit einem rotierenden Smartphone und einer Figur, die über den Bildschirm hinausragt. Auf Mobilgeräten entfällt der Download der Modelle.',
      stack:
        'Next.js, React Three Fiber, Three.js, Framer Motion, Meshopt, KTX2',
      referenceLabel: 'Visuelle Referenz auf TikTok ansehen',
      details: {
        desktopAssets: '2,73 MB',
        buildingAsset: '0,99 MB',
        mobileRequests: '0',
      },
      narrative: {
        heading: 'Scrollgesteuerte 3D-Szene',
        context:
          'Beim Scrollen sollte sich das Smartphone drehen und die räumliche Tiefe der Szene sichtbar machen. Ein Video inspirierte mich dazu, die Figur aus dem Display hervortreten zu lassen.',
        approach: [
          'Ich legte die visuelle Richtung fest und nutzte KI zur Unterstützung bei Implementierung und Fehlersuche in React Three Fiber und Three.js. Der Scrollfortschritt steuert die Pose des Smartphones, und die Canvas rendert bei Bedarf. Eine eigene Kamera rendert die Szene im Display, damit deren Perspektive der Drehung des Smartphones folgt.',
          'Ich wählte GLB-Modelle, damit die Perspektive während der Drehung erhalten bleibt. Auf dem Desktop wird die Szene nach der ersten Darstellung des Inhalts geladen. Die Figur und das Gebäude werden erst beim Beginn der Drehung angefordert. Dank Meshopt-Geometrie und KTX2-Texturen ist die GLB-Datei des Gebäudes 993.612 Byte groß.',
        ],
        outcome: [
          'Die drei Desktop-GLBs umfassen zusammen 2.727.672 Byte. Auf Mobilgeräten ist das Portfolio ohne Download der 3D-Modelle verfügbar.',
        ],
        testing:
          'Chromium zeichnete bei 1440 px drei GLB-Anfragen und bei 390 px keine auf. Ich prüfte Scrollverhalten und Bildausschnitt im Browser. Regressionstests prüfen die Projektlinks bei einem Ladefehler des Smartphone-Modells sowie kanonische URLs, hreflang und Sitemap-Einträge im Produktionsbuild. KI unterstützte mich beim Schreiben und Ausführen von Tests. Für Performance und SEO nutzte ich Lighthouse.',
      },
    },
  },
}
