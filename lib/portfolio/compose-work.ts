import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkContent, WorkSection } from "@/lib/portfolio/types";
import {
  getWorkArticleMedia,
  getWorkPreview,
  getWorkSectionShowcases,
  getWorkShowcaseStack,
} from "@/lib/portfolio/work-media";
import type { WorkSlug } from "@/lib/portfolio/work-slugs";
import { workProjects } from "@/lib/portfolio/work-projects";

const sectionIds = ["problem", "role", "solution", "result", "proof"] as const;

type TraingeStory = {
  situation: string;
  task: string;
  action: string;
  result: string;
};

function createTraingeStorySections(
  prefix: string,
  story: TraingeStory,
  labels: Dictionary["portfolio"]["traingeSections"],
  mediaSection?: string,
): WorkSection[] {
  return [
    { id: `${prefix}-situation`, label: labels.problem, body: story.situation },
    { id: `${prefix}-task`, label: labels.role, body: story.task },
    {
      id: `${prefix}-action`,
      label: labels.solution,
      body: story.action,
      ...(mediaSection ? { mediaSection } : {}),
    },
    { id: `${prefix}-result`, label: labels.result, body: story.result },
  ];
}

export function composeWork(
  dict: Dictionary,
  locale: Locale,
  slug: WorkSlug,
): WorkContent {
  const project = dict.portfolio.projects[slug];
  const metadata = workProjects[slug];

  const sectionLabels = slug === "wedding-rsvp"
    ? dict.portfolio.weddingSections
    : slug === "trainge"
    ? dict.portfolio.traingeSections
    : dict.portfolio.sections;
  const sections = sectionIds.map((id) => ({
    id,
    label: sectionLabels[id],
    body: project[id],
  }));

  const [problem, role, solution, result, proof] = sections;
  const {
    venueBooking,
    roomCalendar,
    bodyComposition,
    selfTraining,
    technicalSeo,
    developerExperience,
  } = dict.portfolio.traingeWork;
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
    roleSummary: slug === "trainge" ? dict.portfolio.traingeWork.roleSummary : undefined,
    stackLabel: dict.portfolio.stackLabel,
    stack: project.stack,
    metrics: "featuredMetric" in project
      ? [project.featuredMetric, ...project.metrics]
      : project.metrics,
    sections: slug === "trainge"
      ? [
          { id: "venue-booking", label: venueBooking, sections: [problem, role, solution, result, proof] },
          {
            id: "room-calendar",
            label: roomCalendar.label,
            productLink: {
              href: "https://trainge.com/en/calendar",
              label: roomCalendar.linkLabel,
            },
            sections: createTraingeStorySections(
              "room-calendar",
              roomCalendar.story,
              dict.portfolio.traingeSections,
              "room-calendar",
            ),
          },
          {
            id: "body-composition",
            label: bodyComposition.label,
            sections: createTraingeStorySections(
              "body-composition",
              bodyComposition.story,
              dict.portfolio.traingeSections,
            ),
          },
          {
            id: "self-training",
            label: selfTraining.label,
            productLink: {
              href: "https://trainge.com/en/self-training",
              label: selfTraining.linkLabel,
            },
            sections: createTraingeStorySections(
              "self-training",
              selfTraining.story,
              dict.portfolio.traingeSections,
            ),
          },
          {
            id: "technical-seo",
            label: technicalSeo.label,
            sections: createTraingeStorySections(
              "technical-seo",
              technicalSeo.story,
              dict.portfolio.traingeSections,
            ),
          },
          {
            id: "developer-experience",
            label: developerExperience.label,
            sections: createTraingeStorySections(
              "developer-experience",
              developerExperience.story,
              dict.portfolio.traingeSections,
            ),
          },
        ]
      : sections,
  };
}
