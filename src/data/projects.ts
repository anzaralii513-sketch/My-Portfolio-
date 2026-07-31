import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "justchocols",
    name: "JustChocols",
    description:
      "An e-commerce web application for a chocolate shop — product catalog, cart, and order management, built with ASP.NET Core and Angular.",
    longDescription:
      "A full-stack e-commerce application currently in development. The backend is a RESTful ASP.NET Core API over a SQL Server database handling products, orders, and customer data. The Angular front-end provides the storefront: product browsing, cart, and checkout flow. Built as a practical application of full-stack patterns — relational schema design, API layering, and component-based UI.",
    techStack: ["ASP.NET Core", "Angular", "SQL Server", "C#", "TypeScript"],
    category: "Full Stack",
    githubUrl: undefined, // TODO: Anzar — add GitHub URL
    liveUrl: undefined,
    imageUrl: undefined,
    featured: true,
    status: "in-progress",
    year: 2026,
  },
  {
    id: "portfolio-website",
    name: "Portfolio Website",
    description:
      "This site — a developer portfolio with a 3D animated hero, dark/light mode, animated skills marquee, and a working contact form.",
    longDescription:
      "Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and React Three Fiber. The 3D hero falls back to a static gradient on mobile and under reduced-motion, and pauses rendering when offscreen. Includes a contact form backed by Resend with Zod validation, an MDX blog, and full SEO (dynamic OG images, sitemap, JSON-LD).",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "React Three Fiber"],
    category: "Frontend",
    githubUrl: "https://github.com/anzaralii513-sketch/My-Portfolio-",
    liveUrl: "https://my-portfolio-flax-alpha-28.vercel.app",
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