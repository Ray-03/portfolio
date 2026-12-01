import { siteConfig } from "@/lib/site";

export const en = {
  meta: {
    title: "Richard Rinaldy | React & Next.js Engineer, Indonesia",
    description:
      "Richard Rinaldy is a React and Next.js engineer in Tangerang, Indonesia. Explore case studies in property analytics, multilingual SEO, and high-volume transactions.",
  },
  apps: {
    github: "GitHub",
  },
  about: {
    role: "Full-Stack & Front-End Software Engineer",
    lead: `I’m based in Tangerang and have worked with teams in Singapore, Taiwan, and Indonesia since ${siteConfig.careerStartYear}. I build React and Next.js products, scale high-volume systems, and use SEO to drive measurable growth in organic traffic.`,
    hireKicker: "Open to full-time roles",
    contactEmail: "Email",
    contactLinkedIn: "LinkedIn",
    skillsLabel: "Skills",
    educationLabel: "Education",
    education: "B.S. in Computer Science · Binus University",
    skills: {
      frontend: {
        label: "Front-End",
        detail:
          "React · Next.js · TypeScript · Tailwind · Zustand · React Query",
      },
      seo: {
        label: "SEO & i18n",
        detail: "JSON-LD · Merchant Center · locales · Lighthouse · GTM",
      },
      fullstack: {
        label: "Full-Stack",
        detail: "Node.js · NestJS · Python · REST APIs",
      },
      systems: {
        label: "Systems",
        detail: "PostgreSQL · Elasticsearch · Ceph · MySQL",
      },
      cloud: {
        label: "Cloud",
        detail: "AWS · GCP · Docker · Cloud Run",
      },
    },
    credentials: [
      {
        label: "Certification",
        value: "AWS Certified Cloud Practitioner · valid until Feb 2029",
      },
      {
        label: "Award",
        value: "1st Place — Start On: Hackathon 2021",
      },
    ],
  },
  chatbot: {
    title: "Ask AI",
    lead: "Open a terminal session with Richard's assistant — ask about his work, stack, or interests like ChatGPT.",
    placeholder: "ask about Richard's work…",
    send: "enter",
    host: "visitor@richard-rinaldy",
    path: "~/ask",
    prompt: "visitor@richard:~$",
    boot: [
      "Ask AI v1.0 — portfolio assistant for Richard Rinaldy",
      "Grounded in shipped work only. Type a question or run a suggestion.",
    ],
    suggestionsLabel: "# suggested commands",
    thinking: "thinking…",
    hint: "enter to send · esc to stop streaming",
    suggestions: [
      "What are Richard's main Front-End skills?",
      "How did Richard improve SEO at Trainge?",
      "What are Richard's hobbies outside coding?",
    ],
    error:
      "Something went wrong, and the assistant might not be configured yet. Please reach out to Richard directly by email.",
    rateLimit:
      "Too many questions from this network. Wait a minute, then ask about Richard's portfolio again.",
    rejected:
      "That request was blocked. Ask about Richard's work, stack, or background only.",
    disabled:
      "Ask AI is paused right now. Email or LinkedIn still reach Richard directly.",
    budget:
      "Ask AI hit today's site-wide limit. Check back tomorrow, or email Richard directly.",
  },
  portfolio: {
    title: "Achievements and proof of work",
    back: "Home",
    stackLabel: "Stack",
    sections: {
      problem: "Problem",
      role: "Role",
      solution: "Solution",
      result: "Result",
      additionalWork: "Other work at Shopee",
      proof: "Proof",
    },
    projects: [
      {
        name: "Market Capitalization View",
        company: "PropertyLimBrothers · Singapore",
        achievement: "600k+ property records",
        description:
          "I built a React and Next.js dashboard for comparing Singapore property prices and trends across 600,000+ transaction records.",
        impact: "Cut user research time by up to 30%.",
        stack: "React.js, Next.js, Data Analytics",
        problem:
          "Analysts compared Singapore property prices across scattered views, so research took too long. The market view had to stay fast inside the existing React and Next.js product.",
        role: "Owned the interactive Market Capitalization View: filters, comparison states, and the analyst layout. Defined the metrics with the Singapore team.",
        solution:
          "I combined dynamic charts, multi-criteria filters, and price comparisons in one view. I used virtualized rendering to limit how much data the interface draws at once.",
        result: "Cut user research time by up to 30%.",
        proof:
          "There is no public URL for this internal product. The figure above is the outcome that can be shared.",
      },
      {
        name: "SEO & i18n Architecture",
        company: "Trainge · Taiwan",
        achievement: "1,400 → 3,500 indexed products",
        description:
          "I rebuilt multilingual SEO in Next.js with hreflang and JSON-LD, and connected the product feed to Google Merchant Center.",
        impact:
          "Indexed products in Google Merchant Center rose from about 1,400 to 3,500.",
        stack: "Next.js, JSON-LD, i18n, Tailwind CSS",
        problem:
          "Search and product feeds were hard to discover across languages. Lighthouse SEO sat at 60, and Merchant Center indexed about 1,400 products.",
        role: "Owned the SEO architecture, JSON-LD, and i18n routing, and worked with the product team on a dynamic scheduling calendar.",
        solution:
          "Rebuilt metadata and hreflang, added JSON-LD structured data, connected Google Merchant Center, and shipped the calendar in Next.js.",
        result:
          "Lighthouse SEO moved from 60 to 90. Indexed products grew from about 1,400 to about 3,500.",
        proof:
          "These are the measured outcomes that can be shared publicly. Further detail is available in conversation.",
      },
      {
        name: "High-Scale Transactions & SEO",
        additionalWork: "I also built the Treasure Chest campaign mini-game in TypeScript and optimized rendering and asset loading to reach 60 FPS in the UI.",
        company: "Shopee · Indonesia",
        achievement: "60 FPS campaign mini-game",
        description:
          "I scaled transaction processing on Ceph distributed storage and improved organic search on the same product.",
        impact:
          "Handled about 14,000 daily operations. Organic traffic rose 35% in three months.",
        stack: "Node.js, Python, Ceph, PostgreSQL, Elasticsearch",
        problem:
          "Daily transactions had to stay reliable at high volume, and organic search was weak. Lighthouse SEO started at 45.",
        role: "Owned scaling the transaction path and the SEO improvements on the same product surface, with the platform team on storage and search.",
        solution:
          "Scaled the transaction system on Ceph distributed storage, used PostgreSQL and Elasticsearch where the workload needed them, and applied the same SEO practice on the front end.",
        result:
          "About 14,000 daily operations held reliably. SEO moved from 45 to 92, and organic traffic rose 35% within 3 months.",
        proof:
          "This work is not a public personal repository. The figures above are the outcomes that can be shared.",
      },
    ],
  },
  notFound: {
    kicker: "HTTP 404",
    title: "Not Found",
    lead: "The requested URL was not found on this server. No matching route.",
    home: "Home",
    pathLabel: "GET",
  },
  phonePreview: {
    title: "3D phone preview",
    viewingAngle: "Viewing angle",
    front: "Front",
    side: "Side",
    back: "Back",
    description: "3D phone and Counter-Strike character viewed at {angle} degrees.",
    loading: "Loading character…",
  },
  a11y: {
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    language: "Language",
    skipToContent: "Skip to content",
    phoneAnimation: "A rotating 3D phone. A Counter-Strike character emerges from the screen, then a projectile moves left.",
    sendQuestion: "Send question (Enter)",
    stopResponse: "Stop response (Esc)",
  },
};

export type Dictionary = typeof en;
