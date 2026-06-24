export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    github: string;
    linkedin: string;
    email: string;
    whatsapp: string;
  };
  author: {
    name: string;
    email: string;
  };
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
}

export type ProjectStatus = "completed" | "in-progress" | "archived";

export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  category: string;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  status: ProjectStatus;
  year: number;
}

export interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  year: number;
  type: "work" | "education" | "milestone";
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear?: number;
  description?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  coverImage?: string;
  readingTime?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
