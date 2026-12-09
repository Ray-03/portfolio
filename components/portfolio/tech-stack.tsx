import Image from "next/image";
import type { HomeContent } from "@/lib/portfolio/types";

type GroupLabels = HomeContent["techStackGroups"];
type Technology = { icon?: string; name: string; iconClass?: string };

const groups: {
  id: keyof GroupLabels;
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

export function TechStack({ title, labels }: { title: string; labels: GroupLabels }) {
  return (
    <section aria-labelledby="tech-stack-heading" className="mt-8">
      <h2
        id="tech-stack-heading"
        className="font-heading text-3xl font-medium tracking-[0.035em] text-foreground"
      >
        {title}
      </h2>
      <div className="mt-4 divide-y divide-border/75 rounded-sm border border-border/75 bg-card/50 px-3 sm:px-4">
        {groups.map(({ id, technologies }) => (
          <div
            key={id}
            className="grid gap-1.5 py-2 sm:py-3 lg:grid-cols-[7rem_minmax(0,1fr)] lg:items-center lg:gap-3"
          >
            <h3 id={`tech-stack-${id}`} className="text-sm font-medium text-foreground">
              {labels[id]}
            </h3>
            <ul
              role="list"
              aria-labelledby={`tech-stack-${id}`}
              className="grid min-w-0 grid-cols-[repeat(auto-fill,minmax(min(100%,4.25rem),1fr))] gap-x-2 gap-y-3"
            >
              {technologies.map(({ icon, name, iconClass }) => (
                <li
                  key={name}
                  className="flex min-w-0 flex-col items-center gap-1.5 text-center text-xs font-medium text-foreground"
                >
                  {icon && (
                    <Image
                      src={`/tech-stack/${icon}`}
                      alt=""
                      width={28}
                      height={28}
                      unoptimized
                      className={`size-7 object-contain ${iconClass ?? ""}`}
                    />
                  )}
                  <span className="wrap-anywhere">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
