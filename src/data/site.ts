import type { SiteConfig, NavItem } from "@/types";

// TODO: Anzar — fill in your real URLs below
export const GITHUB_URL = "https://github.com/anzaralii513-sketch";
export const LINKEDIN_URL = "https://linkedin.com/in/YOUR_USERNAME";
export const EMAIL = "anzaralii513@gmail.com";
export const WHATSAPP_URL = "https://wa.me/923105506883";

export const siteConfig: SiteConfig = {
  name: "Anzar Ali",
  title: "Anzar Ali — AI Engineer & Full Stack Developer",
  tagline: "Building scalable web applications and AI-powered solutions.",
  description:
    "Anzar Ali is an AI Engineer and Full Stack Developer specializing in Next.js, React, Node.js, and AI integrations. Building scalable web applications and AI-powered solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://anzarali.dev",
  ogImage: "/og-image.png",
  links: {
    github: "https://github.com/anzaralii513-sketch",
    linkedin: LINKEDIN_URL,
    email: "anzaralii513@gmail.com",
    whatsapp: "https://wa.me/923105506883",
  },
  author: {
    name: "Anzar Ali",
    email: "anzaralii513@gmail.com",
  },
};

export const navItems: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];
