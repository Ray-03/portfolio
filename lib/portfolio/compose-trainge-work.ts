import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkContribution, WorkMedia } from "@/lib/portfolio/types";
import { getWorkArticleMedia } from "@/lib/portfolio/work-media";

const contributionIds = [
  "venue-booking",
  "room-calendar",
  "body-composition",
  "self-training",
  "technical-seo",
  "developer-experience",
] as const;

type ContributionId = (typeof contributionIds)[number];

const contributionByMediaSection: Partial<Record<NonNullable<WorkMedia["section"]>, ContributionId>> = {
  problem: "venue-booking",
  solution: "venue-booking",
  "room-calendar": "room-calendar",
  "self-training-action": "self-training",
};

export function composeTraingeContributions(dict: Dictionary): WorkContribution[] {
  const { sections: labels, traingeWork } = dict.portfolio;
  const { contributions, bookingEvidence } = traingeWork;
  const contributionLinks: Partial<Record<ContributionId, { href: string; label: string }>> = {
    "room-calendar": { href: "https://trainge.com/en/calendar", label: traingeWork.calendarLink },
    "self-training": { href: "https://trainge.com/en/self-training", label: traingeWork.selfTrainingLink },
  };
  const mediaByContribution = new Map<ContributionId, WorkMedia[]>();
  for (const image of getWorkArticleMedia(dict, "trainge")) {
    const id = image.section && contributionByMediaSection[image.section];
    if (!id) continue;
    const images = mediaByContribution.get(id);
    if (images) images.push(image);
    else mediaByContribution.set(id, [image]);
  }

  return contributionIds.map((id) => {
    const copy = contributions[id];
    const images = mediaByContribution.get(id);
    const blocks = [
      { label: labels.problem, paragraphs: [copy.problem] },
      { label: labels.approach, paragraphs: copy.approach },
      { label: labels.outcome, paragraphs: copy.outcome },
    ];
    if ("testing" in copy) {
      blocks.push({ label: labels.testing, paragraphs: [copy.testing] });
    }
    return {
      id,
      heading: copy.heading,
      navLabel: "navLabel" in copy ? copy.navLabel : undefined,
      blocks,
      productLink: contributionLinks[id],
      gallery: images && {
        images,
        twoColumns: id === "self-training",
        note: id === "venue-booking" ? bookingEvidence : undefined,
      },
    };
  });
}
