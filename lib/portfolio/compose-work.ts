import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkContent, WorkMedia } from "@/lib/portfolio/types";
import { composeTraingeWork } from "@/lib/portfolio/compose-trainge-work";
import { getWorkArticleMedia } from "@/lib/portfolio/work-media";
import type { WorkSlug } from "@/lib/portfolio/work-slugs";
import { workProjects } from "@/lib/portfolio/work-projects";

const sectionIds = ["problem", "role", "solution", "result", "proof"] as const;
type StandardWorkSlug = Exclude<WorkSlug, "trainge">;

type Story = {
  situation: string;
  task: string;
  action: string;
  result: string;
};

function createStorySections(
  prefix: string,
  story: Story,
  labels: Dictionary["portfolio"]["sections"],
) {
  return [
    { id: `${prefix}-situation`, label: labels.problem, body: story.situation },
    { id: `${prefix}-task`, label: labels.role, body: story.task },
    { id: `${prefix}-action`, label: labels.solution, body: story.action },
    { id: `${prefix}-result`, label: labels.result, body: story.result },
  ];
}

function composeStories(dict: Dictionary, slug: StandardWorkSlug) {
  const { projects, proofLabels, sections: labels } = dict.portfolio;
  const project = projects[slug];
  const proofLabel = slug === "wedding-rsvp"
    ? proofLabels[slug]
    : labels.proof;
  const sections = sectionIds.map((id) => ({
    id,
    label: id === "proof" ? proofLabel : labels[id],
    body: project[id],
  }));

  if (slug === "shopee-scale-and-seo") {
    const { tabLabel, treasureChest } = projects[slug];
    return [
      { id: "lending-escrow", label: tabLabel, sections },
      {
        id: "treasure-chest",
        label: treasureChest.label,
        sections: [
          ...createStorySections("treasure-chest", treasureChest.story, labels),
          { id: "treasure-chest-proof", label: proofLabel, body: treasureChest.proof },
        ],
      },
    ];
  }

  return [{ id: slug, label: projects[slug].tabLabel, sections }];
}

export function composeWork(
  dict: Dictionary,
  locale: Locale,
  slug: WorkSlug,
): WorkContent {
  if (slug === "trainge") return composeTraingeWork(dict, locale);

  const project = dict.portfolio.projects[slug];
  const metadata = workProjects[slug];
  const productLinkCopy = metadata.productLinkKey
    ? dict.portfolio.productLinks[metadata.productLinkKey]
    : undefined;
  const mediaBySection = new Map<string, WorkMedia[]>();
  for (const image of getWorkArticleMedia(dict, slug)) {
    if (!image.section) continue;
    const images = mediaBySection.get(image.section);
    if (images) images.push(image);
    else mediaBySection.set(image.section, [image]);
  }

  return {
    backHref: localePath(locale, "#selected-work"),
    backLabel: dict.portfolio.selectedWork,
    name: project.name,
    company: project.company,
    productLink: metadata.productUrl && productLinkCopy
      ? { href: metadata.productUrl, ...productLinkCopy }
      : undefined,
    description: project.description,
    stackLabel: dict.portfolio.stackLabel,
    stack: project.stack,
    contentsLabel: dict.portfolio.contentsLabel,
    details: "featuredMetric" in project
      ? [project.featuredMetric, ...project.metrics]
      : project.metrics,
    contributions: composeStories(dict, slug).map(({ id, label, sections }) => {
      const images = sections.flatMap((section) => mediaBySection.get(section.id) ?? []);
      return {
        id,
        heading: label,
        blocks: sections.map(({ id, label, body }) => ({ id, label, paragraphs: [body] })),
        gallery: images.length > 0
          ? { images, featuredFirst: slug === "wedding-rsvp" }
          : undefined,
      };
    }),
  };
}
