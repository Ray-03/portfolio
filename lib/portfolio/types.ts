export type TextLink = {
  icon: "email" | "linkedin" | "github";
  href: string;
  label: string;
  external?: boolean;
};

export type WorkSummary = {
  href: string;
  name: string;
  company: string;
  summary: string;
  impact: string;
};

export type WorkSection = {
  id: string;
  label: string;
  body: string;
};

export type HomeContent = {
  name: string;
  role: string;
  hireKicker: string;
  lead: string;
  links: TextLink[];
  achievements: string[];
  workTitle: string;
  works: WorkSummary[];
  skillsLabel: string;
  skills: {
    id: string;
    label: string;
    detail: string;
  }[];
  educationLabel: string;
  education: string;
  credentials: { label: string; value: string }[];
};

export type WorkContent = {
  backHref: string;
  backLabel: string;
  name: string;
  company: string;
  description: string;
  stackLabel: string;
  stack: string;
  sections: WorkSection[];
};

export type MissingContent = {
  kicker: string;
  title: string;
  lead: string;
  homeHref: string;
  homeLabel: string;
  pathLabel: string;
  pathname: string;
};
