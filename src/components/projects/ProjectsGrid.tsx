"use client";

import { useState, useMemo, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Search, X, FolderOpen } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import { projects, projectCategories } from "@/data/projects";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.21, 0.45, 0.15, 1.0];

export function ProjectsGrid() {
  const reduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /* ── Filtered list ── */
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return projects.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  /* ── Arrow-key navigation for filter tabs ── */
  const handleTabKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      let next: number | null = null;
      if (e.key === "ArrowRight") next = (index + 1) % projectCategories.length;
      if (e.key === "ArrowLeft")  next = (index - 1 + projectCategories.length) % projectCategories.length;
      if (e.key === "Home")       next = 0;
      if (e.key === "End")        next = projectCategories.length - 1;
      if (next !== null) {
        e.preventDefault();
        tabRefs.current[next]?.focus();
        setActiveCategory(projectCategories[next]);
      }
    },
    [],
  );

  const cardV = {
    hidden:  reduced ? {} : { opacity: 0, y: 20, scale: 0.97 },
    visible: reduced ? {} : { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: EASE } },
    exit:    reduced ? {} : { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
  };

  return (
    <div>
      {/* ── Controls ── */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        {/* Category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {projectCategories.map((cat, i) => {
            const selected = activeCategory === cat;
            return (
              <button
                key={cat}
                ref={(el) => { tabRefs.current[i] = el; }}
                role="tab"
                aria-selected={selected}
                aria-controls="projects-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveCategory(cat)}
                onKeyDown={(e) => handleTabKeyDown(e, i)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-150",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Keyword search */}
        <div role="search" className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects…"
            aria-label="Search projects by name, description, or technology"
            className={cn(
              "h-9 w-full rounded-lg border border-border bg-background",
              "pl-9 pr-8 text-sm text-foreground placeholder:text-muted-foreground",
              "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
            )}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

      </div>

      {/* Accessible live region — announces result count to screen readers */}
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"} found
      </p>

      {/* ── Grid / Empty state ── */}
      <div
        id="projects-panel"
        role="tabpanel"
        aria-label={`${activeCategory} projects`}
        tabIndex={-1}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.length > 0 ? (
            <motion.div
              key="grid"
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              layout
            >
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  variants={cardV}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="flex flex-col"
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={reduced ? {} : { opacity: 0, y: 16 }}
              animate={reduced ? {} : { opacity: 1, y: 0 }}
              exit={reduced ? {} : { opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center py-24 text-center"
              aria-label="No projects match your search"
            >
              <FolderOpen
                className="mb-4 h-14 w-14 text-muted-foreground/30"
                aria-hidden="true"
              />
              <p className="font-heading text-lg font-semibold">No projects found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a different keyword or clear the filter.
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Clear search
                  </button>
                )}
                {activeCategory !== "All" && (
                  <button
                    type="button"
                    onClick={() => { setActiveCategory("All"); setSearch(""); }}
                    className="rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Show all projects
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
