import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { WorkSlug } from "@/lib/portfolio/work-slugs";

type WorkProjectMetadata = {
  logo?: string;
  productUrl?: string;
  productLinkKey?: keyof Dictionary["portfolio"]["productLinks"];
};

export const workProjects: Record<WorkSlug, WorkProjectMetadata> = {
  "propertylimbrothers-market-view": {
    logo: "/work-logos/propertylimbrothers.jpg",
  },
  trainge: {
    logo: "/work-logos/trainge.jpg",
    productUrl: "https://trainge.com/en/calendar",
    productLinkKey: "trainge",
  },
  "shopee-scale-and-seo": {
    logo: "/work-logos/shopee.ico",
  },
  "wedding-rsvp": {
    productUrl: "https://richard-wedding-rsvp.vercel.app/",
    productLinkKey: "wedding-rsvp",
  },
  "portfolio-3d": {},
};