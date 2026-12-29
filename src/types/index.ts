export type NavItem = {
  id: string;
  label: string;
  href: `#${string}`;
};

export type SkillGroup = {
  title: string;
  items: readonly string[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: readonly string[];
  github: string;
  featured?: boolean;
  plate?: "docforge" | "supportmind";
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: readonly string[];
  technologies: readonly string[];
};

export type EducationItem = {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  status: string;
};

export type Principle = {
  title: string;
  description: string;
};

export type Language = {
  name: string;
  level: string;
};
