import { siteConfig } from "@/lib/site";

/**
 * Single English source of truth grounding the AI Assistant chatbot.
 * Not localized — the model is instructed to answer in whichever
 * language the visitor writes in, regardless of this data's language.
 */

export const richardData = {
  identity: {
    name: siteConfig.name,
    role: siteConfig.title,
    location: siteConfig.location,
    email: siteConfig.email,
    github: siteConfig.github,
    linkedin: siteConfig.linkedin,
    careerStartYear: siteConfig.careerStartYear,
  },

  education: {
    degree: "B.S. in Computer Science",
    school: "Binus University",
    gpa: "3.71/4.00",
  },

  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      validUntil: "February 2029",
    },
  ],

  awards: [
    {
      name: "1st Place Winner",
      event: "Start On: Hackathon 2021",
    },
  ],

  experience: [
    {
      company: "Trainge",
      location: "Taiwan",
      project: "Marketplace Booking, SEO & Release Pipeline",
      description:
        "Built month, week, day, and agenda views for booking, with slot-overlap checks in the interface. Set up automated Bitbucket releases with lint and Jest/React Testing Library checks. Worked on technical SEO, Merchant Center feeds, localization, and Zustand state management.",
      impact:
        "Lighthouse SEO score rose from 60 to 90. The reported Merchant Center product count rose from about 1,400 to 3,500. The product status behind the count is unspecified.",
      stack: [
        "React",
        "Next.js",
        "TypeScript",
        "i18next",
        "Zustand",
        "JSON-LD",
        "Bitbucket Pipelines",
        "Jest",
        "React Testing Library",
        "Cypress",
      ],
    },
    {
      company: "Shopee",
      location: "Indonesia",
      project: "Lending Admin Tools & Campaign Games",
      description:
        "Worked at Shopee for 3 years and 7 months as Junior Engineer, Game Engineer, and Full Stack Engineer. Built and maintained lending admin interfaces for buyer loans, seller loans, and fast escrow. The scope was primarily front end, with some backend contributions.",
      impact:
        "The lending system reportedly handled about 14,000 daily operations. The separate Treasure Chest campaign game reached a reported 60 FPS.",
      stack: ["JavaScript", "TypeScript", "Cocos Creator", "MySQL"],
    },
    {
      company: "PropertyLimBrothers",
      location: "Singapore",
      project: "Singapore Property Analytics Dashboard",
      description:
        "During five months at PropertyLimBrothers, built interactive charts and heatmaps, shareable URL filters, and virtualized data views. Integrated REST APIs with limited backend support.",
      impact:
        "The production dataset contained 600,000+ records. Reported up to 30% less research time. The baseline, period, and sample size are unavailable for public review.",
      stack: [
        "React",
        "TypeScript",
        "Next.js (SSR/ISR)",
        "Tailwind CSS",
        "REST APIs",
      ],
    },
  ],

  personalProjects: [
    {
      project: "Wedding Invitation & RSVP",
      description:
        "Built the invitation and RSVP interface independently. Used personalized invitation paths, Firebase Authentication checks, and Firestore to track attendance and dietary responses. Full guest flows use personal links, and guest records are private.",
      stack: [
        "React",
        "Tailwind CSS",
        "Firebase Authentication",
        "Cloud Firestore",
        "Vercel",
      ],
    },
  ],

  techStack: {
    frontend: [
      "JavaScript",
      "Semantic HTML",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Zustand",
      "React Query",
      "Framer Motion",
    ],
    mobile: ["Flutter", "Dart"],
    backend: ["Node.js", "NestJS", "Python", "REST APIs"],
    dataAndInfra: [
      "PostgreSQL",
      "MySQL",
      "Elasticsearch",
      "Ceph Distributed Storage",
      "Amazon DynamoDB",
      "SAS",
    ],
    cloud: ["AWS", "EC2", "S3", "RDS", "GCP", "Cloud Run", "Docker"],
    testing: ["Cypress (end-to-end)", "Jest (unit testing)"],
    gameDevelopment: ["Cocos Creator"],
    practices: [
      "SEO architecture",
      "JSON-LD structured data",
      "i18n / multi-language systems",
      "Core Web Vitals",
      "AI-assisted prototyping and debugging, with code review and browser testing",
      "CI / CD",
      "Git",
    ],
  },

  interests: {
    photography: {
      label: "Landscape Photography",
      summary:
        "Shoots landscapes with manual camera settings and RAW capture, favoring wide, quiet framing.",
    },
    music: {
      label: "Music",
      summary:
        "Listens mostly to instrumental and cinematic arrangements while working.",
    },
    travel: {
      label: "Travel & History",
      summary:
        "Has traveled through Europe (France, Switzerland) and Asia (South Korea, Japan, Italy), with an interest in the history behind the places visited.",
    },
    fitness: {
      label: "Fitness & Custom Tech",
      summary:
        "Builds custom desktop PCs (Lian Li cases, be quiet! cooling) and follows a Push-Pull-Legs (PPL) training routine.",
    },
  },

  faqs: [
    {
      question: "Is Richard available for new opportunities?",
      answer:
        "Richard is open to hearing about new opportunities. The best way to check current availability and timing is to reach out directly via email or LinkedIn.",
    },
    {
      question: "What are Richard's compensation expectations?",
      answer:
        "Richard prefers to discuss compensation based on the specific role's scope and responsibilities, and is happy to align expectations directly in conversation rather than quote a number here.",
    },
    {
      question: "What roles is Richard most interested in?",
      answer:
        "Richard is most interested in Full-Stack Engineer roles focused on React / Next.js products, API integration, and data-backed workflows, especially where performance, SEO, or system scalability matter.",
    },
  ],
} as const;
