import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Certification, HomeContent } from "@/lib/portfolio/types";
import { getWorkPreview } from "@/lib/portfolio/work-media";
import {
  portfolioBuildSlug,
  selectedWorkSlugs,
  type WorkSlug,
} from "@/lib/portfolio/work-slugs";
import { workProjects } from "@/lib/portfolio/work-projects";
import { siteConfig } from "@/lib/site";

export function workPath(locale: Locale, slug: WorkSlug) {
  return `/${locale}/work/${slug}`;
}

export function composeHome(dict: Dictionary, locale: Locale): HomeContent {
  const portfolioBuild = {
    href: workPath(locale, portfolioBuildSlug),
    label: dict.portfolio.projects[portfolioBuildSlug].name,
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
      const project = dict.portfolio.projects[slug];
      return {
        href: workPath(locale, slug),
        name: project.name,
        company: project.company,
        description: project.description,
        logo: workProjects[slug].logo,
        preview: getWorkPreview(dict, slug),
        result: "featuredMetric" in project ? project.featuredMetric : undefined,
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
