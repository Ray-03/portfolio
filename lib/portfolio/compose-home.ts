import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Certification, CertificationGroup, HomeContent } from "@/lib/portfolio/types";
import { getWorkPreview } from "@/lib/portfolio/work-media";
import {
  portfolioBuildSlug,
  selectedWorkSlugs,
  workPath,
} from "@/lib/portfolio/work-slugs";
import { workProjects } from "@/lib/portfolio/work-projects";
import { siteConfig } from "@/lib/site";

function groupCertifications(certifications: Certification[]): CertificationGroup[] {
  const groups = new Map<string, CertificationGroup>();
  for (const certification of certifications) {
    const { issuer } = certification;
    const key = issuer.trim().toLocaleLowerCase();
    const group = groups.get(key);
    if (group) {
      group.certifications.push(certification);
    } else {
      groups.set(key, { key, issuer, certifications: [certification] });
    }
  }
  return [...groups.values()];
}

export function composeHome(dict: Dictionary, locale: Locale): HomeContent {
  return {
    name: siteConfig.name,
    role: dict.about.role,
    lead: dict.about.lead,
    phoneLabels: {
      animation: dict.a11y.phoneAnimation,
      loading: dict.phonePreview.loadingScene,
      unavailable: dict.phonePreview.unavailable,
    },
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
    portfolioBuild: {
      href: localePath(locale, workPath(portfolioBuildSlug)),
      ...dict.about.portfolioBuild,
    },
    works: selectedWorkSlugs.map((slug) => {
      const project = dict.portfolio.projects[slug];
      return {
        href: localePath(locale, workPath(slug)),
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
    expertiseLabel: dict.about.expertiseLabel,
    expertise: Object.entries(dict.about.expertise).map(([id, copy]) => ({
      id,
      ...copy,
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
    certificationGroups: groupCertifications(dict.about.certifications),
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
