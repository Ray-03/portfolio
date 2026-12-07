import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkContent } from "@/lib/portfolio/types";
import { getWorkArticleMedia } from "@/lib/portfolio/work-media";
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

  const sectionLabels = slug === "wedding-rsvp" ? dict.portfolio.weddingSections : dict.portfolio.sections;
  const sections = sectionIds.map((id) => ({
    id,
    label: sectionLabels[id],
    body: project[id],
  }));

  const [problem, role, solution, result, proof] = sections;
  const { venueBooking, roomCalendar, bodyComposition, technicalSeo } = dict.portfolio.traingeWork;
  const hasProductLink = slug === "trainge" || slug === "wedding-rsvp";
  return {
    backHref: `/${locale}#selected-work`,
    backLabel: dict.portfolio.selectedWork,
    name: project.name,
    company: project.company,
    productLink: hasProductLink ? { href: workProductUrls[slug], ...dict.portfolio.productLinks[slug] } : undefined,
    media: getWorkArticleMedia(dict, slug),
    description: project.description,
    stackLabel: dict.portfolio.stackLabel,
    stack: project.stack,
    metrics: project.featuredMetric ? [project.featuredMetric, ...project.metrics] : project.metrics,
    sections: slug === "trainge"
      ? [
          role,
          { id: "venue-booking", label: venueBooking, sections: [problem, solution, result, proof] },
          { id: "room-calendar", feature: true, ...roomCalendar },
          { id: "body-composition", feature: true, ...bodyComposition },
          { id: "technical-seo", feature: true, ...technicalSeo },
        ]
      : sections,
  };
}
