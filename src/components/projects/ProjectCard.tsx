"use client";

import { ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/* ─── Inline GitHub SVG (lucide v1 dropped brand icons) ─── */
function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

/* ─── Gradient map per category ─── */
const GRADIENT: Record<string, string> = {
  "Full Stack": "from-teal-500/30 via-emerald-500/20 to-indigo-500/25",
  "AI":         "from-violet-500/30 via-purple-500/20 to-teal-500/25",
  "Frontend":   "from-blue-500/30 via-sky-500/20 to-cyan-500/25",
  "Backend":    "from-orange-500/25 via-amber-500/20 to-yellow-500/20",
};

const STATUS_LABEL: Record<Project["status"], string> = {
  completed:     "Completed",
  "in-progress": "In Progress",
  archived:      "Archived",
};

const STATUS_CLASS: Record<Project["status"], string> = {
  completed:     "bg-green-500/15 text-green-500 dark:text-green-400",
  "in-progress": "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  archived:      "bg-muted-foreground/15 text-muted-foreground",
};

interface Props {
  project: Project;
}

export function ProjectCard({ project }: Props) {
  const gradient = GRADIENT[project.category] ?? "from-primary/20 to-indigo-500/20";

  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">

      {/* ── Placeholder image band ── */}
      <div className={cn("relative h-44 bg-gradient-to-br", gradient)}>

        {/* Status badge */}
        <span className={cn(
          "absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-semibold",
          STATUS_CLASS[project.status],
        )}>
          {STATUS_LABEL[project.status]}
        </span>

        {/* Year pill */}
        <span className="absolute bottom-3 left-3 rounded-full bg-background/70 px-2.5 py-0.5 font-mono text-xs text-muted-foreground backdrop-blur-sm">
          {project.year}
        </span>

        {/* Watermark letter */}
        <div className="absolute inset-0 flex items-center justify-center select-none" aria-hidden="true">
          <span className="font-heading text-8xl font-black text-foreground/[0.06]">
            {project.category[0]}
          </span>
        </div>
      </div>

      {/* ── Card body ── */}
      <div className="flex flex-1 flex-col gap-4 p-5">

        {/* Title + description */}
        <div className="flex-1 space-y-2">
          <h3 className="font-heading text-lg font-bold leading-snug tracking-tight transition-colors group-hover:text-primary">
            {project.name}
          </h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>

        {/* Tech chips */}
        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.techStack.map((tech) => (
            <li key={tech}>
              <span className="inline-block rounded-md border border-border bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                {tech}
              </span>
            </li>
          ))}
        </ul>

        {/* Action buttons */}
        <div className="flex items-center gap-2 pt-1">

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code on GitHub`}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Code
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-label="Source code not public yet"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5 cursor-not-allowed opacity-40")}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Code
            </button>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live demo`}
              className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-label="Live demo not available"
              className={cn(buttonVariants({ size: "sm" }), "gap-1.5 cursor-not-allowed opacity-40")}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </button>
          )}

        </div>
      </div>
    </article>
  );
}
