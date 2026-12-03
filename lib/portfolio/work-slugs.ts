/**
 * Stable work identities. `portfolio.projects` in every dictionary follows this
 * order: copy can change, slugs cannot.
 */
export const workSlugs = [
  "propertylimbrothers-market-view",
  "trainge-seo-i18n",
  "shopee-scale-and-seo",
  "wedding-rsvp",
] as const;

export type WorkSlug = (typeof workSlugs)[number];

export const selectedWorkSlugs = [
  "trainge-seo-i18n",
  "shopee-scale-and-seo",
  "propertylimbrothers-market-view",
  "wedding-rsvp",
] as const satisfies readonly WorkSlug[];

export const workProductUrls: Partial<Record<WorkSlug, string>> = {
  "trainge-seo-i18n": "https://trainge.com",
  "propertylimbrothers-market-view": "https://nucleus.propertylimbrothers.com/tech-tools/market-cap",
  "wedding-rsvp": "https://richard-wedding-rsvp.vercel.app/",
};

export function isWorkSlug(value: string): value is WorkSlug {
  return (workSlugs as readonly string[]).includes(value);
}
