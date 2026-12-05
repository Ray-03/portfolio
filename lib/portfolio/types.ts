export type TextLink = {
  key: string;
  icon: "email" | "linkedin" | "github" | "cv";
  href: string;
  label: string;
  external?: boolean;
  download?: boolean;
};

export type WorkSummary = {
  href: string;
  productHref?: string;
  name: string;
  company: string;
  description: string;
  logo?: string;
  result: Metric;
};

export type WorkSection = {
  id: string;
  label: string;
  body: string;
};

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills?: string[];
  url?: string;
  expires?: string;
};

export type Recommendation = {
  name: string;
  role: string;
  company: string;
  quote: string;
  date: string;
  relationship: string;
};

export type Interest = {
  label: string;
  summary: string;
  icon?: string;
};

export type HomeContent = {
  name: string;
  role: string;
  lead: string;
  links: TextLink[];
  selectedWorkTitle: string;
  openProjectLabel: string;
  caseStudyLabel: string;
  works: WorkSummary[];
  techStackLabel: string;
  techStackGroups: {
    frontend: string;
    seo: string;
    mobile: string;
    backend: string;
    data: string;
    cloud: string;
    testing: string;
    gameDevelopment: string;
  };
  skillsLabel: string;
  skills: {
    id: string;
    label: string;
    detail: string;
  }[];
  educationLabel: string;
  education: string;
  educationGpa?: string;
  educationActivities?: string;
  credentials: { label: string; value: string }[];
  certificationLabels: { title: string; validUntil: string; more: string };
  certifications: Certification[];
  testimonials: {
    title: string;
    description: string;
    pauseLabel: string;
    playLabel: string;
    recommendations: Recommendation[];
  };
  interests: Interest[];
};

export type Metric = {
  label: string;
  value: string;
};

export type WorkContent = {
  backHref: string;
  backLabel: string;
  name: string;
  company: string;
  productLink?: { href: string; label: string };
  description: string;
  stackLabel: string;
  stack: string;
  metrics?: Metric[];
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
