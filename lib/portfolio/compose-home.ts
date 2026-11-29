import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { HomeContent } from "@/lib/portfolio/types";
import { workSlugs, type WorkSlug } from "@/lib/portfolio/work-slugs";
import { siteConfig } from "@/lib/site";

export function workPath(locale: Locale, slug: WorkSlug) {
  return `/${locale}/work/${slug}`;
}

function projects(dict: Dictionary) {
  if (dict.portfolio.projects.length !== workSlugs.length) {
    throw new Error(
      `Expected ${workSlugs.length} portfolio projects, received ${dict.portfolio.projects.length}.`,
    );
  }
  return dict.portfolio.projects;
}

export function composeHome(dict: Dictionary, locale: Locale): HomeContent {
  const items = projects(dict);

  return {
    name: siteConfig.name,
    role: dict.about.role,
    hireKicker: dict.about.hireKicker,
    lead: dict.about.lead,
    achievements: dict.about.achievements,
    links: [
      { icon: "email", href: `mailto:${siteConfig.email}`, label: dict.about.contactEmail },
      {
        href: siteConfig.linkedin,
        icon: "linkedin",
        label: dict.about.contactLinkedIn,
        external: true,
      },
      { icon: "github", href: siteConfig.github, label: dict.apps.github, external: true },
    ],
    workTitle: dict.portfolio.title,
    works: items.map((project, index) => ({
      href: workPath(locale, workSlugs[index]),
      name: project.name,
      company: project.company,
      summary: project.description,
      impact: project.impact,
    })),
    skillsLabel: dict.about.skillsLabel,
    skills: Object.entries(dict.about.skills).map(([id, copy]) => ({
      id,
      ...copy,
    })),
    educationLabel: dict.about.educationLabel,
    education: dict.about.education,
    credentials: dict.about.credentials.map((item) => ({
      label: item.label,
      value: item.value,
    })),
  };
}
