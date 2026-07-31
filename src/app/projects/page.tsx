import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects | Anzar Ali",
  description:
    "All projects by Anzar Ali — full-stack web applications built with ASP.NET Core, Angular, and Next.js. Filter by category or search by keyword.",
};

export default function ProjectsPage() {
  return (
    <main>
      {/* Page hero */}
      <div className="section-padding pb-0">
        <div className="container-narrow text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Portfolio
          </p>
          <h1 className="font-heading text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            All Projects
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Everything I&apos;ve built — filter by category or search by keyword.
          </p>
        </div>
      </div>

      {/* Grid + controls */}
      <div className="section-padding pt-12">
        <div className="container-narrow">
          <ProjectsGrid />
        </div>
      </div>
    </main>
  );
}
