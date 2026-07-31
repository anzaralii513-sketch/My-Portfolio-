import type { SiteConfig, NavItem } from "@/types";

// TODO: Anzar — fill in your real URLs below
export const GITHUB_URL = "https://github.com/anzaralii513-sketch";
// TODO: Anzar — add your LinkedIn URL. Empty for now; social-link renderers skip empty URLs.
export const LINKEDIN_URL = "";
export const EMAIL = "anzaralii513@gmail.com";
export const WHATSAPP_URL = "https://wa.me/923105506883";

export const siteConfig: SiteConfig = {
  name: "Anzar Ali",
  title: "Anzar Ali — Full Stack Developer",
  tagline: "Building web applications with ASP.NET Core, Angular, and modern JavaScript.",
  description:
    "Anzar Ali is a Full Stack Developer building web applications with ASP.NET Core, Angular, SQL Server, and Next.js.",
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
