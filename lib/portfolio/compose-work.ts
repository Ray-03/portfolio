import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkContent } from "@/lib/portfolio/types";
import {
  getWorkArticleMedia,
  getWorkPreview,
  getWorkSectionShowcases,
  getWorkShowcaseStack,
} from "@/lib/portfolio/work-media";
import type { WorkSlug } from "@/lib/portfolio/work-slugs";
import { workProjects } from "@/lib/portfolio/work-projects";

const sectionIds = ["problem", "role", "solution", "result", "proof"] as const;

export function composeWork(
  dict: Dictionary,
  locale: Locale,
  slug: WorkSlug,
): WorkContent {
  const project = dict.portfolio.projects[slug];
  const metadata = workProjects[slug];

  const sectionLabels = slug === "wedding-rsvp" ? dict.portfolio.weddingSections : dict.portfolio.sections;
  const sections = sectionIds.map((id) => ({
    id,
    label: sectionLabels[id],
    body: project[id],
  }));

  const [problem, role, solution, result, proof] = sections;
  const { venueBooking, roomCalendar, bodyComposition, technicalSeo } = dict.portfolio.traingeWork;
  const productLinkCopy = metadata.productLinkKey
    ? dict.portfolio.productLinks[metadata.productLinkKey]
    : undefined;
  const media = getWorkArticleMedia(dict, slug);
  return {
    backHref: `/${locale}#selected-work`,
    backLabel: dict.portfolio.selectedWork,
    name: project.name,
    company: project.company,
    productLink: metadata.productUrl && productLinkCopy
      ? { href: metadata.productUrl, ...productLinkCopy }
      : undefined,
    media,
    showcase: getWorkPreview(dict, slug) ?? media.find((image) => !image.section),
    sectionShowcases: getWorkSectionShowcases(dict, slug),
    showcaseStack: getWorkShowcaseStack(dict, slug),
    description: project.description,
    stackLabel: dict.portfolio.stackLabel,
    stack: project.stack,
    metrics: "featuredMetric" in project
      ? [project.featuredMetric, ...project.metrics]
      : project.metrics,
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
