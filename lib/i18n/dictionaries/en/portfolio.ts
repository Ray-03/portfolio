export const portfolio = {
  closeScreenshotLabel: "Close screenshot",
  originalImageLabel: "View full-size screenshot",
  contentsLabel: "Contributions",
  proofLabels: {
    "wedding-rsvp": "Invitation preview",
  },
  productLinks: {
    trainge: {
      label: "Visit Trainge",
      note: "Official Taiwan site in Traditional Chinese.",
    },
    "wedding-rsvp": {
      label: "Open the invitation site",
      note: "The full RSVP flow requires a personal invitation link.",
    },
  },
  traingeWork: {
    name: "Building a Better Fitness Experience at Trainge",
    description:
      "Frontend engineering across booking and scheduling, fitness tracking, multilingual discoverability, and developer experience. My work focused on technical SEO, frontend performance, and delivering product features that support the fitness and wellness experience.",
    labels: {
      problem: "The Problem",
      approach: "Engineering Approach",
      outcome: "Outcome",
      testing: "Testing & Validation",
    },
    details: {
      role: { label: "Role", value: "Frontend Engineer" },
      industry: { label: "Industry", value: "Fitness & Wellness" },
      focus: { label: "Focus", value: "Product Engineering & Technical SEO" },
      platform: { label: "Platform", value: "Web Application" },
    },
    calendarLink: "Open Trainge Calendar",
    selfTrainingLink: "Open Trainge Self-Training",
    bookingEvidence:
      "Both screenshots use sample data. They show the former course-booking flow and an example of the updated venue-booking flow.",
    contributions: {
      "venue-booking": {
        heading: "Booking Availability & Checkout",
        problem:
          "Customers could select unavailable classes, trainers, or venues and only discover scheduling conflicts during checkout, forcing them to rebuild their selections.",
        approach: [
          "I owned the frontend implementation of availability-aware booking. I built an MVP, iterated through engineering and design reviews, and coordinated API requirements with the backend team.",
          "I disabled unavailable time slots and introduced multi-slot selection for course bookings.",
        ],
        outcome: [
          "Customers can identify available slots and select multiple sessions directly from the schedule before proceeding to checkout.",
        ],
        testing:
          "I validated the booking flow through Cypress end-to-end tests before deployment.",
      },
      "room-calendar": {
        heading: "Calendar & Resource Scheduling",
        problem:
          "Trainers, customers, and managers lacked a shared view of schedules. Different facilities also required different capacity and booking constraints.",
        approach: [
          "I built month, week, day, and agenda calendar views with resource-specific scheduling rules.",
          "I implemented availability constraints for exclusive-use facilities, such as padel courts, and capacity-based scheduling for shared spaces, such as yoga rooms.",
        ],
        outcome: [
          "A unified scheduling experience allows customers and staff to view availability according to each resource's booking rules.",
        ],
      },
      "body-composition": {
        heading: "Connected Health Data & Visualization",
        navLabel: "Connected Health Data",
        problem:
          "Customers needed a convenient way to track changes in body composition without manually recording every measurement.",
        approach: [
          "I integrated measurement data from connected scales through existing APIs and transformed historical readings into visual tracking interfaces for weight, muscle mass, and other body composition metrics.",
        ],
        outcome: [
          "Customers can review historical measurements and monitor changes in their body composition over time.",
        ],
      },
      "self-training": {
        heading: "Interactive Exercise Selection & Workout Logging",
        navLabel: "Exercise & Workout Logging",
        problem:
          "Users training independently needed a way to discover relevant exercises, customize workout plans, and maintain a record of their training sessions.",
        approach: [
          "I owned the frontend workflow from exercise discovery to workout logging.",
          "I built an interactive anatomical body map for muscle-based exercise filtering, exercise selection interfaces, and structured forms for recording sets, repetitions, and weights.",
        ],
        outcome: [
          "Users can discover targeted exercises, customize training plans, and record workouts within a unified experience.",
        ],
      },
      "technical-seo": {
        heading: "Technical SEO & Internationalization",
        problem:
          "Inconsistent heading structures, incomplete structured data, and localization issues created technical barriers to multilingual search discoverability.",
        approach: [
          "I improved heading semantics, JSON-LD structured data, localized URLs, hreflang annotations, internal linking, robots directives, XML sitemaps, and Google Merchant Center feeds.",
          "I validated technical changes through Cypress tests and staging checks before release.",
        ],
        outcome: [
          "These changes established a stronger technical foundation for multilingual search discoverability.",
          "Long-term organic traffic and ranking impact could not be independently verified.",
        ],
      },
      "developer-experience": {
        heading: "Developer Experience & Code Quality",
        problem:
          "Inconsistent formatting added noise to pull requests, and gaps in local validation could let build failures reach shared branches.",
        approach: [
          "I introduced shared Prettier configurations, linting rules, and automated pre-push build validation using Husky.",
          "This established consistent code formatting and blocked pushes when local build checks failed under the configured workflow.",
        ],
        outcome: [
          "Reduced formatting-related review noise and enabled developers to identify build failures earlier in the development workflow.",
        ],
      },
    },
  },
  media: {
    traingeVenue: {
      alt: "Venue schedule with a date picker, a grid of bookable time slots, and two selected slots in the cart.",
      caption:
        "Trainge Venue Booking with sample data. Compare availability and select slots before checkout.",
    },
    traingeCourse: {
      label: "Before · Course Booking",
      alt: "Trainge course schedule with a date picker and a Book control for a private appointment.",
      caption:
        "Customers only found out a slot was unavailable after adding it to the cart and trying to check out.",
    },
    traingeVenueAfter: {
      label: "After · Venue Booking",
      alt: "Trainge venue booking grid with available time slots and two selected slots shown in the cart.",
      caption:
        "An example venue schedule shows availability before customers select a slot and proceed to checkout. Shown with sample data.",
    },
    traingeRoom: {
      label: "Room view",
      alt: "Trainge Room Calendar with bookings side by side on the same time grid.",
      caption: "The Room Calendar day view with sample bookings.",
    },
    traingeAgenda: {
      label: "Schedule view",
      alt: "Trainge calendar with a date picker and an agenda of classes and time off grouped by day.",
      caption: "The agenda lists bookings and blocked time in date order.",
    },
    traingeSelfTrainingSelection: {
      label: "Exercise selection",
      alt: "Front and back body diagrams with the upper back highlighted and a selected exercise listing its target muscles.",
      caption: "Tap a muscle group to filter the exercise list and see which muscles each movement trains.",
    },
    traingeSelfTrainingPlan: {
      label: "Workout plan",
      alt: "Training plan with exercise rows, weight and rep inputs, and an Add Set button.",
      caption: "Add sets and record weight and reps for each exercise before saving the workout.",
    },
    plbMarket: {
      alt: "Historical property dashboard table showing district prices, demand indicators, and trendlines.",
      caption:
        "Archived screenshot of Market Capitalization View. The columns compare prices, demand, and trends by Singapore district.",
    },
    portfolio3d: {
      alt: "Spider-Man emerges from a tilted 3D phone with the Empire State Building visible through the display.",
      caption:
        "Desktop showcase captured in Chromium near the end of the scroll-driven turn.",
    },
    weddingHero: {
      alt: "Wedding invitation hero with a pink bouquet and wedding rings, captioned 'She said yes.'",
      caption:
        "Love Story — The Promise chapter of the digital wedding invitation.",
    },
    weddingCouple: {
      alt: "The Couple section showing groom John Doe and bride Jane Doe with their individual portraits.",
      caption: "Introducing the couple with photos and family introductions.",
    },
    weddingGallery1: {
      alt: "Pre-wedding photo of a bridal bouquet held by two hands.",
      caption: "Pre-wedding gallery — bridal bouquet detail.",
    },
    weddingGallery2: {
      alt: "Pre-wedding photo of the couple embracing on a pebble beach.",
      caption: "Pre-wedding gallery — couple by the sea.",
    },
    weddingGallery3: {
      alt: "Pre-wedding close-up of the couple holding hands.",
      caption: "Pre-wedding gallery — holding hands.",
    },
    weddingGallery4: {
      alt: "Pre-wedding photo of the couple walking under confetti with bridesmaids.",
      caption: "Pre-wedding gallery — confetti celebration.",
    },
    weddingGallery5: {
      alt: "Pre-wedding photo of a uniformed officer walking with the bride.",
      caption: "Pre-wedding gallery — procession.",
    },
    weddingGallery6: {
      alt: "Pre-wedding photo of the couple under a veil with a building background.",
      caption: "Pre-wedding gallery — veil portrait.",
    },
    weddingCountdown: {
      alt: "Countdown timer showing days, hours, minutes, and seconds until the wedding.",
      caption: "The Celebration — counting down to the big day.",
    },
    weddingLocation: {
      alt: "Event location screen with live stream and reception details at Ayana Bali.",
      caption: "Event Location — live stream and ceremony venue.",
    },
    weddingGuestbook: {
      alt: "Digital guest book with name, message, and RSVP attendance options.",
      caption: "Guest Book — RSVP confirmation and message form.",
    },
  },
  selectedWork: "Selected work",
  stackLabel: "Stack:",
  sections: {
    problem:
      "Situation",
    role:
      "Task",
    solution:
      "Action",
    result:
      "Result",
    proof:
      "Evidence",
  },
  projects: {
    "propertylimbrothers-market-view": {
      name: "Singapore Property Analytics Dashboard",
      company: "PropertyLimBrothers · Singapore",
      featuredMetric: {
        label: "Property transaction records",
        value: "600k+",
      },
      tabLabel: "Market Capitalization View",
      description:
        "I built a dashboard front end that let analysts compare Singapore districts and share filtered views across a dataset of more than 600,000 property transactions.",
      stack:
        "React, TypeScript, Next.js (SSR/ISR), Tailwind CSS, REST API integration",
      metrics: [],
      problem:
        "Property analysts needed one place to compare prices, demand, and historical trends across Singapore districts.",
      role:
        "During five months at PropertyLimBrothers, I was responsible for the dashboard front end, including interactive charts, shareable filters, and browser performance. I integrated existing REST APIs and helped with some backend work.",
      solution:
        "I built trend charts and heatmaps, stored filters in Next.js query parameters, and virtualized the results table so the browser rendered only the rows in view.",
      result:
        "Analysts could compare districts in one dashboard and reopen the same filtered view from a shared link. The platform’s dataset contained more than 600,000 property transactions.",
      proof:
        "The dashboard has since been retired. The archived screenshot shows the original comparison table.",
    },
    trainge: {
      name: "Booking & Scheduling at Trainge",
      company: "Trainge · Taiwan",
      description:
        "I built front-end features that let Trainge customers check availability before checkout and improved the site’s technical SEO for multilingual searches in Taiwan.",
      stack:
        "React, Next.js, TypeScript, i18next, Zustand, JSON-LD, Bitbucket Pipelines, Jest, Cypress",
    },
    "shopee-scale-and-seo": {
      name: "Lending Admin Tools & Campaign Games",
      company: "Shopee · Indonesia",
      featuredMetric: {
        label: "Operational scope",
        value: "Lending & escrow",
      },
      tabLabel: "Lending & Escrow",
      description:
        "I built and maintained Shopee’s internal lending and escrow interfaces and developed the in-app Treasure Chest game, which had a reported frame rate of 60 FPS.",
      stack: "JavaScript, TypeScript, Cocos Creator, MySQL",
      metrics: [
        { label: "Reported lending operations per day", value: "~14,000" },
        { label: "Reported Treasure Chest frame rate", value: "60 FPS" },
      ],
      problem:
        "Shopee’s operations team used internal tools for buyer loans, seller loans, and fast escrow.",
      role:
        "After progressing from Junior Engineer to Game Engineer and then Full Stack Engineer, I took on work on the lending admin tools. My focus was the front end, with some backend contributions.",
      solution:
        "I developed and maintained admin features that the operations team used for lending and escrow.",
      result:
        "The tools supported daily lending and escrow work on a lending system with a reported volume of about 14,000 operations per day.",
      proof:
        "The admin tools were internal to Shopee.",
      treasureChest: {
        label: "Treasure Chest",
        story: {
          situation:
            "Shopee ran Treasure Chest as a campaign mini-game inside its app.",
          task:
            "As a Game Engineer, I was responsible for building the game and optimizing how it rendered and loaded assets.",
          action:
            "I built Treasure Chest in Cocos Creator and optimized its rendering and asset loading.",
          result:
            "Treasure Chest ran inside the Shopee app and had a reported frame rate of 60 FPS.",
        },
        proof: "The game was available inside the Shopee app as part of the campaign.",
      },
    },
    "wedding-rsvp": {
      name: "Wedding Invitation & RSVP",
      company: "Personal project",
      tabLabel: "Invitation & RSVP",
      description:
        "I built my wedding invitation in two weeks. Personalized links sent guests to the right session, and one RSVP list helped me plan the headcount.",
      stack:
        "React, Tailwind CSS, Firebase Authentication, Cloud Firestore, Vercel",
      metrics: [],
      problem:
        "We invited different groups to the morning and evening sessions. I couldn’t find a vendor that met those needs, and vendors typically charged extra for that customization.",
      role:
        "With the date fixed, I gave myself two weeks to build and verify the flow from opening the right invitation to recording the guest’s RSVP.",
      solution:
        "I created personalized links for each session and stored the guest list and responses in Cloud Firestore. I used AI to generate code, reviewed the features myself, and ran black-box tests from a guest’s perspective.",
      result:
        "I could see who was coming and who couldn’t attend in one list and use those responses to plan the headcount.",
      proof:
        "The preview shows the invitation design. Guest names and responses are private.",
    },
    "portfolio-3d": {
      name: "How I Built This Portfolio",
      company: "Personal project",
      featuredMetric: { label: "Desktop GLB assets", value: "2.73 MB" },
      tabLabel: "Scroll-driven 3D scene",
      description:
        "I built a scroll-driven 3D scene for this portfolio. Its desktop models total 2.73 MB, and a mobile browser test requested zero GLBs.",
      stack:
        "Next.js, React Three Fiber, Three.js, Framer Motion, Meshopt, KTX2",
      metrics: [
        { label: "Building GLB", value: "0.99 MB" },
        { label: "GLB requests in mobile test", value: "0" },
      ],
      problem:
        "The building needed to show depth and change perspective as the phone turned. The pre-rendered WebP I evaluated was small and had a fixed perspective.",
      role:
        "I set the visual requirements for the building, including perspective and clipping, and decided which 3D assets should load on mobile.",
      solution:
        "I used AI to compare WebP and GLB and investigate framing, asset size, and clipping. I chose a 3D model compressed with Meshopt geometry and KTX2 textures. I also evaluated how to present restricted work and chose screenshots and case studies for Trainge and PropertyLimBrothers.",
      result:
        "The building model is 993,612 bytes, and all three desktop models total 2,727,672 bytes. The live 3D scene is omitted on mobile.",
      proof:
        "I verified the three GLB requests at 1440 px and zero at 390 px in Chromium. I inspected framing in scroll captures in both directions. Byte counts apply to the model files.",
    },
  },
};
