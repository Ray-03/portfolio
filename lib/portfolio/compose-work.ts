import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkContent, WorkSection } from "@/lib/portfolio/types";
import { workSlugs, type WorkSlug } from "@/lib/portfolio/work-slugs";

const sectionIds = ["problem", "role", "solution", "result", "proof"] as const;

export function composeWork(
  dict: Dictionary,
  locale: Locale,
  slug: WorkSlug,
): WorkContent {
  const project = dict.portfolio.projects[workSlugs.indexOf(slug)];
  if (!project) {
    throw new Error(`Missing copy for ${slug}.`);
  }

  const sections: WorkSection[] = sectionIds.map((id) => ({
    id,
    label: dict.portfolio.sections[id],
    body: project[id],
  }));
  if (project.additionalWork) {
    sections.push({
      id: "additional-work",
      label: dict.portfolio.sections.additionalWork,
      body: project.additionalWork,
    });
  }

  return {
    backHref: `/${locale}`,
    backLabel: dict.portfolio.back,
    name: project.name,
    company: project.company,
    description: project.description,
    stackLabel: dict.portfolio.stackLabel,
    stack: project.stack,
    sections,
  };
}
