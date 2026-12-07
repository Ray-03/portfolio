/**
 * Stable work identities. `portfolio.projects` in every dictionary follows this
 * order. Keep redirects for renamed public slugs.
 */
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

export const workProductUrls = {
  trainge: "https://trainge.com/en/calendar",
  "wedding-rsvp": "https://richard-wedding-rsvp.vercel.app/",
} as const satisfies Partial<Record<WorkSlug, string>>;

export function isWorkSlug(value: string): value is WorkSlug {
  return (workSlugs as readonly string[]).includes(value);
}
