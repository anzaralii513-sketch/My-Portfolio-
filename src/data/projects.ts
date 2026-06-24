import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "bakery-erp",
    name: "Bakery ERP System",
    description:
      "A full-featured enterprise resource planning system built for bakery operations — inventory, orders, sales tracking, and reporting in one place.",
    longDescription:
      "An ERP that manages day-to-day bakery operations through a single dashboard: inventory tracking, order management, sales records, and reporting. Built with an ASP.NET Core REST API over a SQL Server database, with an Angular front-end for staff and owners.",
    techStack: ["ASP.NET Core", "Angular", "SQL Server", "C#"],
    category: "Full Stack",
    githubUrl: undefined, // TODO: Anzar — add GitHub URL
    liveUrl: undefined,   // TODO: Anzar — add live demo URL
    imageUrl: undefined,
    featured: true,
    status: "completed",
    year: 2025,
  },
  {
    id: "ai-chatbot",
    name: "AI Chatbot",
    description:
      "A context-aware conversational AI assistant built on the OpenAI API with LangChain for multi-turn conversation memory.",
    longDescription:
      "A conversational assistant that uses the OpenAI API with LangChain to maintain context across multiple turns. Built with a clean, responsive Next.js interface with streaming responses.",
    techStack: ["OpenAI API", "LangChain", "Next.js"],
    category: "AI",
    githubUrl: undefined, // TODO: Anzar — add GitHub URL
    liveUrl: undefined,
    imageUrl: undefined,
    featured: true,
    status: "completed",
    year: 2025,
  },
  {
    id: "portfolio-website",
    name: "Portfolio Website",
    description:
      "This very site — a premium developer portfolio with a 3D hero, animated sections, dark/light mode, and a contact form backed by Resend.",
    longDescription:
      "Built with Next.js 16 (App Router), Tailwind CSS v4, Framer Motion, and React Three Fiber for the 3D particle hero (with mobile and reduced-motion fallbacks). Fully accessible, responsive from 360px to 1440px, with SEO via dynamic OG images, sitemap, and JSON-LD.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React Three Fiber"],
    category: "Frontend",
    githubUrl: undefined, // TODO: Anzar — add GitHub URL
    liveUrl: undefined,
    imageUrl: undefined,
    featured: true,
    status: "completed",
    year: 2026,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const projectCategories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];