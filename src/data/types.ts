export type Entry = {
  org: string;
  role: string;
  place: string;
  period: string;
  bullets: string[];
};

export type Impact = "critical" | "high" | "medium";

export type Screenshot = { src: string; caption: string };

export type Project = {
  id: string;
  exhibit: string;
  name: string;
  impact: Impact;
  stack: string[];
  summary: string;
  detail: string;
  features?: string[];
  repoUrl?: string;
  repoLabel?: string;
  demo?: "hashrecon" | "ransomware" | "portrecon";
  screenshots?: Screenshot[];
};

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  image?: string;
};

export type Award = {
  title: string;
  detail: string;
  date: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Profile = {
  name: string;
  handle: string;
  location: string;
  email: string;
  linkedin: string;
  githubPrimary: string;
  githubPrimaryLabel: string;
  githubSecondary: string;
  githubSecondaryLabel: string;
  cvHref: string;
  cvHrefOther: string;
  badges: string[];
  abstract: string;
};

export type Content = {
  profile: Profile;
  experience: Entry[];
  education: Entry[];
  projects: Project[];
  certifications: Certification[];
  awards: Award[];
  skills: SkillGroup[];
};
