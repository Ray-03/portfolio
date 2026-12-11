import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkBlock, WorkContent, WorkContribution } from "@/lib/portfolio/types";
import { composeTraingeContributions } from "@/lib/portfolio/compose-trainge-work";
import { getWorkArticleMedia } from "@/lib/portfolio/work-media";
import type { WorkSlug } from "@/lib/portfolio/work-slugs";
import { workProjects } from "@/lib/portfolio/work-projects";

const portfolioVisualReferenceUrl = "https://www.tiktok.com/@taoagou/video/7452148320270699784";
type StandardWorkSlug = Exclude<WorkSlug, "trainge">;

type Narrative = ({ problem: string; context?: never } | { context: string; problem?: never }) & {
  heading: string;
  navLabel?: string;
  approach: string[];
  outcome: string[];
  testing?: string;
  availability?: string;
  demo?: string;
};

function composeContribution(
  id: string,
  copy: Narrative,
  labels: Dictionary["portfolio"]["sections"],
): WorkContribution {
  // Keep existing subsection fragments working as copy moves into the new headings.
  const fragments = id === "treasure-chest"
    ? ["situation", "task", "action", "result", "proof"].map((suffix) => `${id}-${suffix}`)
    : ["problem", "role", "solution", "result", "proof"];
  const [problem, role, approach, outcome, proof] = fragments;
  const disclosure = copy.availability
    ? { label: labels.availability, paragraphs: [copy.availability] }
    : copy.demo ? { label: labels.demo, paragraphs: [copy.demo] } : undefined;
  const blocks: WorkBlock[] = [
    { id: problem, label: copy.problem ? labels.problem : labels.context, paragraphs: [copy.problem ?? copy.context] },
    { id: approach, previousId: role, label: labels.approach, paragraphs: copy.approach },
    { id: outcome, previousId: copy.testing || disclosure ? undefined : proof, label: labels.outcome, paragraphs: copy.outcome },
  ];
  if (copy.testing) {
    blocks.push({ id: disclosure ? "testing" : proof, label: labels.testing, paragraphs: [copy.testing] });
  }
  if (disclosure) blocks.push({ id: proof, ...disclosure });
  return { id, heading: copy.heading, navLabel: copy.navLabel, blocks };
}

function composeStandardContributions(dict: Dictionary, slug: StandardWorkSlug): WorkContribution[] {
  const { projects, sections: labels } = dict.portfolio;
  const id = slug === "shopee-scale-and-seo" ? "lending-escrow" : slug;
  const contribution = composeContribution(id, projects[slug].narrative, labels);
  if (slug === "shopee-scale-and-seo") {
    return [contribution, composeContribution("treasure-chest", projects[slug].treasureChest, labels)];
  }
  const images = getWorkArticleMedia(dict, slug);
  if (images.length) {
    contribution.gallery = { images, featuredFirst: slug === "wedding-rsvp" };
  }
  if (slug === "portfolio-3d") {
    contribution.productLink = { href: portfolioVisualReferenceUrl, label: projects[slug].referenceLabel };
  }
  return [contribution];
}

export function composeWork(
  dict: Dictionary,
  locale: Locale,
  slug: WorkSlug,
): WorkContent {
  const { detailLabels, projects, traingeWork } = dict.portfolio;
  const project = projects[slug];
  const article = slug === "trainge" ? traingeWork : projects[slug];
  const metadata = workProjects[slug];
  const productLinkCopy = metadata.productLinkKey
    ? dict.portfolio.productLinks[metadata.productLinkKey]
    : undefined;
  return {
    backHref: localePath(locale, "#selected-work"),
    backLabel: dict.portfolio.selectedWork,
    name: article.name,
    company: project.company,
    productLink: metadata.productUrl && productLinkCopy
      ? { href: metadata.productUrl, ...productLinkCopy }
      : undefined,
    description: article.description,
    stackLabel: dict.portfolio.stackLabel,
    stack: project.stack,
    contentsLabel: dict.portfolio.contentsLabel,
    details: Object.entries(article.details).map(([field, value]) => ({
      label: detailLabels[field as keyof typeof detailLabels],
      value,
    })),
    contributions: slug === "trainge" ? composeTraingeContributions(dict) : composeStandardContributions(dict, slug),
  };
}
