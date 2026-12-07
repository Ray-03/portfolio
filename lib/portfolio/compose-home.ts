import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Certification, HomeContent } from "@/lib/portfolio/types";
import { getWorkPreview } from "@/lib/portfolio/work-media";
import { portfolioBuildSlug, selectedWorkSlugs, workSlugs, type WorkSlug } from "@/lib/portfolio/work-slugs";
import { siteConfig } from "@/lib/site";

const workLogos: Partial<Record<WorkSlug, string>> = {
  "propertylimbrothers-market-view": "/work-logos/propertylimbrothers.jpg",
  trainge: "/work-logos/trainge.jpg",
  "shopee-scale-and-seo": "/work-logos/shopee.ico",
};

export function workPath(locale: Locale, slug: WorkSlug) {
  return `/${locale}/work/${slug}`;
}

function projects(dict: Dictionary) {
  if (dict.portfolio.projects.length !== workSlugs.length) {
    throw new Error(
      `Expected ${workSlugs.length} portfolio projects, received ${dict.portfolio.projects.length}.`,
    );
  }
  return dict.portfolio.projects;
}

export function composeHome(dict: Dictionary, locale: Locale): HomeContent {
  const items = projects(dict);
  const portfolioBuild = {
    href: workPath(locale, portfolioBuildSlug),
    label: items[workSlugs.indexOf(portfolioBuildSlug)].name,
  };

  return {
    name: siteConfig.name,
    role: dict.about.role,
    lead: dict.about.lead,
    links: [
      {
        key: "contact-linkedin",
        href: siteConfig.linkedin,
        icon: "linkedin",
        label: dict.about.contactLinkedIn,
        external: true,
      },
      {
        key: "contact-github",
        icon: "github",
        href: siteConfig.github,
        label: dict.apps.github,
        external: true,
      },
      {
        key: "contact-cv",
        href: siteConfig.cv,
        icon: "cv",
        label: dict.about.downloadCv,
        download: true,
      },
    ],
    selectedWorkTitle: dict.portfolio.selectedWork,
    portfolioBuild,
    works: selectedWorkSlugs.map((slug) => {
      const project = items[workSlugs.indexOf(slug)];
      return {
        href: workPath(locale, slug),
        name: project.name,
        company: project.company,
        description: project.description,
        logo: workLogos[slug],
        preview: getWorkPreview(dict, slug),
        result: project.featuredMetric,
      };
    }),
    techStackLabel: dict.about.techStackLabel,
    techStackGroups: dict.about.techStackGroups,
    skillsLabel: dict.about.skillsLabel,
    skills: Object.entries(dict.about.skills).map(([id, copy]) => ({
      id,
      ...copy,
      workLink: id === "ai" ? portfolioBuild : undefined,
    })),
    educationLabel: dict.about.educationLabel,
    education: dict.about.education,
    educationGpa: dict.about.educationGpa,
    educationActivities: dict.about.educationActivities,
    credentials: dict.about.credentials.map((item) => ({
      label: item.label,
      value: item.value,
    })),
    certificationLabels: dict.about.certificationLabels,
    certifications: (dict.about.certifications as Certification[]).map((item) => ({
      name: item.name,
      issuer: item.issuer,
      date: item.date,
      credentialId: item.credentialId,
      skills: item.skills,
      url: item.url,
      expires: item.expires,
    })),
    testimonials: {
      ...dict.about.testimonials,
      recommendations: dict.about.recommendations,
    },
    interests: dict.about.interests.map((item) => ({
      label: item.label,
      summary: item.summary,
      icon: item.icon,
    })),
  };
}
