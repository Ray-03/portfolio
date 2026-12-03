import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkContent, WorkSection } from "@/lib/portfolio/types";
import { workProductUrls, workSlugs, type WorkSlug } from "@/lib/portfolio/work-slugs";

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

  const productHref = workProductUrls[slug];
  return {
    backHref: `/${locale}#selected-work`,
    backLabel: dict.portfolio.selectedWork,
    name: project.name,
    company: project.company,
    productLink: productHref ? { href: productHref, label: dict.portfolio.openProject } : undefined,
    description: project.description,
    stackLabel: dict.portfolio.stackLabel,
    stack: project.stack,
    metrics: [project.featuredMetric, ...project.metrics],
    sections,
  };
}
