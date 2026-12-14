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
      { icon: "typescript.svg", name: "TypeScript" },
      { icon: "framermotion.svg", name: "Framer Motion", iconClass: "dark:invert" },
    ],
  },
  {
    id: "seo",
    technologies: [
      { icon: "lighthouse.svg", name: "Lighthouse" },
    ],
  },
  {
    id: "cloud",
    technologies: [
      { icon: "firebase.svg", name: "Firebase" },
      { icon: "vercel.svg", name: "Vercel", iconClass: "dark:invert" },
    ],
  },
  {
    id: "cicd",
    technologies: [
      { icon: "github.svg", name: "GitHub Actions", iconClass: "dark:invert" },
      { icon: "bitbucket.svg", name: "Bitbucket Pipelines" },
    ],
  },
  {
    id: "testing",
    technologies: [
      { icon: "cypress.svg", name: "Cypress", iconClass: "dark:brightness-0 dark:invert" },
    ],
  },
  {
    id: "gameDevelopment",
    technologies: [
      { icon: "cocos.svg", name: "Cocos Creator", iconClass: "w-20 max-w-full" },
    ],
  },
];
