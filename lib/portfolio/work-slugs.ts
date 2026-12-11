/** Canonical project slugs shared by routes, metadata, media, and locale data. */
export const workSlugs = [
  "propertylimbrothers-market-view",
  "trainge",
  "shopee-scale-and-seo",
  "wedding-rsvp",
  "portfolio-3d",
] as const;

export type WorkSlug = (typeof workSlugs)[number];

export const portfolioBuildSlug = "portfolio-3d" satisfies WorkSlug;

export const selectedWorkSlugs = [
  "trainge",
  "shopee-scale-and-seo",
  "propertylimbrothers-market-view",
  "wedding-rsvp",
] as const satisfies readonly WorkSlug[];

export function isWorkSlug(value: string): value is WorkSlug {
  return (workSlugs as readonly string[]).includes(value);
}

export function workPath(slug: WorkSlug) {
  return `/work/${slug}`;
}
