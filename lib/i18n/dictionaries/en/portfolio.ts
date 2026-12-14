export const portfolio = {
  closeScreenshotLabel: 'Close screenshot',
  originalImageLabel: 'View full-size screenshot',
  contentsLabel: 'Contributions',
  detailLabels: {
    role: 'Role',
    industry: 'Industry',
    focus: 'Focus',
    platform: 'Platform',
    dataset: 'Dataset',
    projectType: 'Project Type',
    scale: 'Scale',
    development: 'Development & Testing',
    lendingVolume: 'Reported daily lending operations',
    gameFrameRate: 'Reported Treasure Chest frame rate',
    desktopAssets: 'Desktop GLB assets',
    buildingAsset: 'Building GLB',
    mobileRequests: 'GLB requests in mobile test',
  },
  productLinks: {
    trainge: {
      label: 'Visit Trainge',
      note: 'Official Taiwan site in Traditional Chinese.',
    },
    'wedding-rsvp': {
      label: 'Open the invitation site',
      note: 'The full RSVP flow requires a personal invitation link.',
    },
  },
  traingeWork: {
    name: 'Product Engineering & Technical SEO at Trainge',
    description:
      'I owned the frontend for availability-aware booking and built resource calendars that account for different booking and capacity rules. My work also covered connected health data, workout tracking, multilingual SEO, and shared development standards.',
    details: {
      role: 'Frontend Engineer',
      industry: 'Fitness & Wellness',
      focus: 'Product Engineering & Technical SEO',
      platform: 'Web Application',
    },
    calendarLink: 'Open Trainge Calendar',
    selfTrainingLink: 'Open Trainge Self-Training',
    bookingEvidence:
      'Both screenshots use sample data. They show the former course-booking flow and an example of the updated venue-booking flow.',
    contributions: {
      'venue-booking': {
        heading: 'Availability-Aware Booking',
        navLabel: 'Booking',
        problem:
          'Customers could select unavailable classes, trainers, or venues and only discover scheduling conflicts during checkout, forcing them to rebuild their selections.',
        approach: [
          'I owned the frontend implementation of availability-aware booking. I built an MVP, iterated through engineering and design reviews, and coordinated API requirements with the backend team.',
          'I disabled unavailable time slots and introduced multi-slot selection for course bookings.',
        ],
        outcome: [
          'Customers can identify available slots and select multiple sessions directly from the schedule before proceeding to checkout.',
        ],
        testing:
          'I validated the booking flow through Cypress end-to-end tests before deployment.',
      },
      'room-calendar': {
        heading: 'Resource Scheduling & Calendars',
        navLabel: 'Resource Scheduling',
        problem:
          'Trainers, customers, and managers lacked a shared view of schedules. Different facilities also required different capacity and booking constraints.',
        approach: [
          'I built month, week, day, and agenda calendar views with resource-specific scheduling rules.',
          'I implemented availability constraints for exclusive-use facilities, such as padel courts, and capacity-based scheduling for shared spaces, such as yoga rooms.',
        ],
        outcome: [
          "A unified scheduling experience allows customers and staff to view availability according to each resource's booking rules.",
        ],
      },
      'body-composition': {
        heading: 'Connected Health Data & Visualization',
        navLabel: 'Connected Health Data',
        problem:
          'Customers needed a convenient way to track changes in body composition without manually recording every measurement.',
        approach: [
          'I integrated measurement data from connected scales through existing APIs and transformed historical readings into visual tracking interfaces for weight, muscle mass, and other body composition metrics.',
        ],
        outcome: [
          'Customers can review historical measurements and monitor changes in their body composition over time.',
        ],
      },
      'self-training': {
        heading: 'Interactive Exercise & Workout Tracking',
        navLabel: 'Exercise & Workout Tracking',
        problem:
          'Users training independently needed a way to discover relevant exercises, customize workout plans, and maintain a record of their training sessions.',
        approach: [
          'I owned the frontend workflow from exercise discovery to workout logging.',
          'I built an interactive anatomical body map for muscle-based exercise filtering, exercise selection interfaces, and structured forms for recording sets, repetitions, and weights.',
        ],
        outcome: [
          'Users can discover targeted exercises, customize training plans, and record workouts within a unified experience.',
        ],
      },
      'technical-seo': {
        heading: 'Technical SEO & Internationalization',
        navLabel: 'Technical SEO',
        problem:
          'Inconsistent heading structures, incomplete structured data, and localization issues created technical barriers to multilingual search discoverability.',
        approach: [
          'I improved heading semantics, JSON-LD structured data, localized URLs, hreflang annotations, internal linking, robots directives, XML sitemaps, and Google Merchant Center feeds.',
        ],
        outcome: [
          'These changes established a stronger technical foundation for multilingual search discoverability.',
          'Long-term organic traffic and ranking impact could not be independently verified.',
        ],
        testing:
          'I validated technical changes through Cypress tests and staging checks before release.',
      },
      'developer-experience': {
        heading: 'Developer Experience & Code Quality',
        navLabel: 'Developer Experience',
        problem:
          'Inconsistent formatting added noise to pull requests, and gaps in local validation could let build failures reach shared branches.',
        approach: [
          'I introduced shared Prettier configurations, linting rules, and automated pre-push build validation using Husky.',
          'This established consistent code formatting and blocked pushes when local build checks failed under the configured workflow.',
        ],
        outcome: [
          'Reduced formatting-related review noise and enabled developers to identify build failures earlier in the development workflow.',
        ],
      },
    },
  },
  media: {
    traingeVenue: {
      alt: 'Venue schedule with a date picker, a grid of bookable time slots, and two selected slots in the cart.',
      caption:
        'Trainge Venue Booking with sample data. Compare availability and select slots before checkout.',
    },
    traingeCourse: {
      label: 'Former course booking',
      alt: 'Trainge course schedule with a date picker and a Book control for a private appointment.',
      caption:
        'Customers only found out a slot was unavailable after adding it to the cart and trying to check out.',
    },
    traingeVenueAfter: {
      label: 'Updated venue booking example',
      alt: 'Trainge venue booking grid with available time slots and two selected slots shown in the cart.',
      caption:
        'An example venue schedule shows availability before customers select a slot and proceed to checkout. Shown with sample data.',
    },
    traingeRoom: {
      label: 'Room view',
      alt: 'Trainge Room Calendar with bookings side by side on the same time grid.',
      caption: 'The Room Calendar day view with sample bookings.',
    },
    traingeAgenda: {
      label: 'Schedule view',
      alt: 'Trainge calendar with a date picker and an agenda of classes and time off grouped by day.',
      caption: 'The agenda lists bookings and blocked time in date order.',
    },
    traingeSelfTrainingSelection: {
      label: 'Exercise selection',
      alt: 'Front and back body diagrams with the upper back highlighted and a selected exercise listing its target muscles.',
      caption:
        'Tap a muscle group to filter the exercise list and see which muscles each movement trains.',
    },
    traingeSelfTrainingPlan: {
      label: 'Workout plan',
      alt: 'Training plan with exercise rows, weight and rep inputs, and an Add Set button.',
      caption:
        'Add sets and record weight and reps for each exercise before saving the workout.',
    },
    plbMarket: {
      alt: 'Historical property dashboard table showing district prices, demand indicators, and trendlines.',
      caption:
        'Archived screenshot of Market Capitalization View. The columns compare prices, demand, and trends by Singapore district.',
    },
    portfolio3d: {
      alt: 'Spider-Man emerges from a tilted 3D phone with the Empire State Building visible through the display.',
      caption:
        'Desktop showcase captured in Chromium near the end of the scroll-driven turn.',
    },
    weddingHero: {
      alt: 'The Couple section with portraits labeled John Doe and Jane Doe.',
      caption: 'Meet the couple in the invitation demo.',
    },
    weddingStory: {
      alt: 'The Promise chapter of Our Love Story, with a photo of wedding rings.',
      caption: 'The couple’s story, told in chapters.',
    },
    weddingCalendar: {
      alt: 'The Celebration section with the wedding date and a countdown in days, hours, minutes, and seconds.',
      caption: 'Wedding date and countdown.',
    },
  },
  selectedWork: 'Selected work',
  workLoadingLabel: 'Loading case study…',
  stackLabel: 'Technology Stack',
  sections: {
    problem: 'The Problem',
    context: 'The Context',
    approach: 'Engineering Approach',
    outcome: 'Outcome',
    testing: 'Testing & Validation',
    availability: 'Project Availability',
    demo: 'Public Demo',
  },
  projects: {
    'propertylimbrothers-market-view': {
      name: 'Singapore Property Analytics Dashboard',
      company: 'PropertyLimBrothers · Singapore',
      description:
        'Built the frontend of a data-intensive property analytics dashboard that enabled analysts to compare Singapore districts, explore historical market trends, and share filtered views across a dataset of more than 600,000 property transactions.',
      stack:
        'React, TypeScript, Next.js (SSR/ISR), Tailwind CSS, REST API integration',
      featuredMetric: {
        label: 'Property transaction records',
        value: '600k+',
      },
      details: {
        role: 'Full-Stack Engineer',
        industry: 'Real Estate & Property Analytics',
        focus: 'Data Visualization & Frontend Performance',
        dataset: '600,000+ property transactions',
      },
      narrative: {
        heading: 'Market Capitalization View',
        problem:
          'Property analysts needed one place to compare prices, demand, and historical market trends across Singapore districts.',
        approach: [
          'I built the frontend for the market view, including historical trend charts and heatmaps, using data from existing REST APIs.',
          'I kept filters in the URL so analysts could share a view and reopen it with the same selections. I virtualized the results table so the browser mounted only the rows near the visible area as analysts scrolled.',
        ],
        outcome: [
          'Analysts could compare districts in one interface and reopen specific research views from shared URLs. The dataset figure describes the platform’s total records.',
        ],
        availability:
          'The original dashboard has been retired. The archived screenshot shows the implemented market comparison interface.',
      },
    },
    trainge: {
      name: 'Booking & Scheduling at Trainge',
      company: 'Trainge · Taiwan',
      description:
        'I built front-end features that let Trainge customers check availability before checkout and improved the site’s technical SEO for multilingual searches in Taiwan.',
      stack:
        'React, Next.js, TypeScript, i18next, Zustand, JSON-LD, Bitbucket Pipelines, Jest, Cypress',
    },
    'shopee-scale-and-seo': {
      name: 'Lending Operations & Interactive Experiences at Shopee',
      company: 'Shopee · Indonesia',
      description:
        'Built frontend workflows for Shopee’s internal lending and escrow tools and developed the Treasure Chest campaign game in Cocos Creator.',
      stack: 'JavaScript, TypeScript, Cocos Creator, MySQL, NestJS',
      featuredMetric: {
        label: 'Operational scope',
        value: 'Lending & escrow',
      },
      details: {
        role: 'Junior Engineer → Game Engineer → Full-Stack Engineer',
        industry: 'E-commerce & Financial Technology',
        focus: 'Lending Operations & Interactive Experiences',
        lendingVolume: 'Approximately 14,000',
        gameFrameRate: '60 FPS',
      },
      narrative: {
        heading: 'Lending & Escrow Operations',
        navLabel: 'Lending & Escrow',
        context:
          'Shopee’s operations teams used internal applications to manage buyer lending, seller lending, and escrow. I joined as a Junior Engineer, became a Game Engineer, and later worked as a Full-Stack Engineer on lending and escrow tools.',
        approach: [
          'I built and maintained the frontend features that internal operations teams used for buyer lending, seller lending, and escrow.',
        ],
        outcome: [
          'The applications supported daily work within a lending system with a reported volume of about 14,000 operations per day.',
        ],
        availability:
          'Access to the applications was limited to Shopee’s internal teams.',
      },
      treasureChest: {
        heading: 'Treasure Chest: In-App Campaign Game',
        navLabel: 'Treasure Chest',
        context:
          'Treasure Chest was a campaign mini-game within the Shopee mobile app.',
        approach: [
          'As a Game Engineer, I built Treasure Chest in Cocos Creator and optimized its rendering and asset loading.',
        ],
        outcome: [
          'Shopee released the game as part of an in-app campaign. Its reported frame rate was 60 FPS.',
        ],
      },
    },
    'wedding-rsvp': {
      name: 'Personalized Wedding Invitation & RSVP Platform',
      company: 'Personal project',
      description:
        'I designed and deployed a personalized invitation and RSVP application. Guest links showed the right event session, and responses were stored together for headcount planning.',
      stack:
        'React, Tailwind CSS, Firebase Authentication, Cloud Firestore, Vercel',
      details: {
        role: 'Designer & Developer',
        projectType: 'Personal Project',
        focus: 'Personalized Invitations & RSVP Management',
        scale: 'Approximately 1,000 invitations',
        development: '2 weeks',
      },
      narrative: {
        heading: 'Personalized Invitations & RSVP Management',
        navLabel: 'Invitations & RSVP',
        problem:
          'Different guest groups were invited to morning and evening sessions. Each group needed the right event details, and I needed one place to manage attendance responses.',
        approach: [
          'I designed the flow from the invitation cover to the event details and RSVP. Each guest’s personalized link opened the invitation for their session.',
          'I used Cloud Firestore to keep guest details and RSVP responses together, giving me one place to check attendance and plan the headcount.',
        ],
        outcome: [
          'The application supported approximately 1,000 invitations. I used the centralized response list to plan the headcount.',
        ],
        testing:
          'I tested the flow from opening a guest’s personal link to saving their RSVP. I used AI to assist with coding during the two-week development and testing period.',
        demo: 'The public demo uses sample identities. Actual guest information and RSVP responses remain private.',
      },
    },
    'portfolio-3d': {
      name: 'Engineering the Scroll-Driven 3D Portfolio',
      company: 'Personal project',
      description:
        'Built a scroll-driven 3D scene for this portfolio, with a rotating phone, a character that extends past the screen, and a smaller loading footprint on mobile.',
      stack:
        'Next.js, React Three Fiber, Three.js, Framer Motion, Meshopt, KTX2',
      referenceLabel: 'Watch the visual reference on TikTok',
      details: {
        desktopAssets: '2.73 MB',
        buildingAsset: '0.99 MB',
        mobileRequests: '0',
      },
      narrative: {
        heading: 'Scroll-Driven 3D Scene',
        context:
          'I wanted the phone to turn as visitors scrolled and reveal depth as it moved. A video reference inspired the moment when the character extends past the display.',
        approach: [
          'I set the visual direction and used AI to help implement and debug the scene in React Three Fiber and Three.js. Scroll progress controls the phone’s pose, and the canvas renders on demand. A separate camera renders the scene inside the phone display so its perspective follows the phone’s turn.',
          'I chose GLB models to preserve perspective as the phone rotated. The desktop scene loads after the opening content paints, then fetches the character and building as the turn begins. Meshopt geometry and KTX2 textures kept the building GLB to 993,612 bytes.',
        ],
        outcome: [
          'The three desktop GLBs total 2,727,672 bytes. Mobile visitors get the portfolio content without downloading the 3D models.',
        ],
        testing:
          'Chromium recorded three GLB requests at 1440 px and zero at 390 px. I checked scroll behavior and framing in the browser. Regression checks cover the project links when the phone model fails and verify canonical URLs, hreflang, and sitemap entries in the production build. I used AI to help write and run tests and ran Lighthouse checks for performance and SEO.',
      },
    },
  },
}
