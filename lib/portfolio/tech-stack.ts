import type { HomeContent } from "@/lib/portfolio/types";

type Technology = { icon?: string; name: string; iconClass?: string };

export const techStackGroups: {
  id: keyof HomeContent["techStackGroups"];
  technologies: Technology[];
}[] = [
  {
    id: "frontend",
    technologies: [
      { icon: "react.svg", name: "React" },
      { icon: "nextjs.svg", name: "Next.js", iconClass: "dark:invert" },
      { icon: "javascript.svg", name: "JavaScript" },
      { icon: "typescript.svg", name: "TypeScript" },
      { icon: "tailwindcss.svg", name: "Tailwind CSS" },
      { icon: "html.svg", name: "HTML" },
      { icon: "css.svg", name: "CSS" },
      { icon: "npm.svg", name: "npm" },
      { icon: "yarn.svg", name: "Yarn" },
      { icon: "bun.svg", name: "Bun" },
      { icon: "reactquery.svg", name: "React Query" },
      { icon: "framermotion.svg", name: "Framer Motion", iconClass: "dark:invert" },
    ],
  },
  {
    id: "seo",
    technologies: [
      { icon: "lighthouse.svg", name: "Lighthouse" },
      { icon: "googletagmanager.svg", name: "Google Tag Manager" },
    ],
  },
  {
    id: "mobile",
    technologies: [
      { icon: "flutter.svg", name: "Flutter" },
      { icon: "dart.svg", name: "Dart" },
      { icon: "swift.svg", name: "Swift" },
    ],
  },
  {
    id: "backend",
    technologies: [
      { icon: "nodejs.svg", name: "Node.js" },
      { icon: "nestjs.svg", name: "NestJS" },
      { icon: "python.svg", name: "Python" },
    ],
  },
  {
    id: "data",
    technologies: [
      { icon: "postgresql.svg", name: "PostgreSQL" },
      { icon: "elasticsearch.svg", name: "Elasticsearch" },
      { icon: "sas.png", name: "SAS", iconClass: "rounded-full" },
      { icon: "mysql.svg", name: "MySQL" },
    ],
  },
  {
    id: "cloud",
    technologies: [
      { icon: "amazonwebservices.svg", name: "AWS", iconClass: "dark:brightness-0 dark:invert" },
      { icon: "googlecloud.svg", name: "Google Cloud" },
      { icon: "docker.svg", name: "Docker" },
      { icon: "firebase.svg", name: "Firebase" },
      { icon: "vercel.svg", name: "Vercel", iconClass: "dark:invert" },
    ],
  },
  {
    id: "cicd",
    technologies: [
      { icon: "git.svg", name: "Git" },
      { icon: "github.svg", name: "GitHub", iconClass: "dark:invert" },
      { icon: "gitlab.svg", name: "GitLab" },
      { icon: "bitbucket.svg", name: "Bitbucket Pipelines" },
    ],
  },
  {
    id: "ai",
    technologies: [
      { icon: "github-copilot.svg", name: "GitHub Copilot", iconClass: "dark:invert" },
      { icon: "cursor.svg", name: "Cursor", iconClass: "dark:invert" },
      { icon: "codex.svg", name: "Codex", iconClass: "dark:invert" },
    ],
  },
  {
    id: "testing",
    technologies: [
      { icon: "cypress.svg", name: "Cypress", iconClass: "dark:brightness-0 dark:invert" },
      { icon: "jest.svg", name: "Jest" },
    ],
  },
  {
    id: "gameDevelopment",
    technologies: [
      { icon: "cocos.svg", name: "Cocos Creator", iconClass: "w-20 max-w-full" },
    ],
  },
];
