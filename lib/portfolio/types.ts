export type TextLink = {
  key: string;
  icon: "linkedin" | "github" | "cv";
  href: string;
  label: string;
  external?: boolean;
  download?: boolean;
};

export type WorkSummary = {
  href: string;
  name: string;
  company: string;
  description: string;
  logo?: string;
  preview?: WorkMedia;
  result?: Metric;
};

export type WorkMedia = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  label?: string;
  section?: "problem" | "solution" | "result" | "room-calendar" | "proof" | "self-training-action";
};

export type ScreenshotLabels = {
  originalImageLabel: string;
  closeScreenshotLabel: string;
};

export type WorkBlock = {
  id?: string;
  previousId?: string;
  label: string;
  paragraphs: string[];
};

export type WorkContribution = {
  id: string;
  heading: string;
  navLabel?: string;
  blocks: WorkBlock[];
  productLink?: { href: string; label: string };
  gallery?: {
    images: WorkMedia[];
    twoColumns?: boolean;
    featuredFirst?: boolean;
    note?: string;
  };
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

export type CertificationGroup = {
  key: string;
  issuer: string;
  certifications: Certification[];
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
  phoneLabels: {
    animation: string;
    loading: string;
    unavailable: string;
  };
  selectedWorkTitle: string;
  portfolioBuild: { href: string; label: string; description: string };
  works: WorkSummary[];
  techStackLabel: string;
  techStackGroups: {
    frontend: string;
    seo: string;
    mobile: string;
    backend: string;
    data: string;
    cloud: string;
    cicd: string;
    testing: string;
    gameDevelopment: string;
    ai: string;
  };
  expertiseLabel: string;
  expertise: {
    id: string;
    label: string;
    detail: string;
  }[];
  educationLabel: string;
  education: string;
  educationGpa?: string;
  educationActivities?: string;
  credentials: { label: string; value: string }[];
  certificationLabels: {
    title: string;
    validUntil: string;
    more: string;
    less: string;
  };
  certificationGroups: CertificationGroup[];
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
  productLink?: { href: string; label: string; note: string };
  description: string;
  stackLabel: string;
  stack: string;
  contentsLabel: string;
  details: Metric[];
  contributions: WorkContribution[];
};
