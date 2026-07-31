"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { featuredProjects } from "@/data/projects";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.21, 0.45, 0.15, 1.0];
const VP = { once: true, margin: "-60px" as const };

export function FeaturedProjects() {
  const reduced = useReducedMotion();

  const heading: Variants = reduced
    ? { hidden: {}, visible: {} }
    : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

  const container: Variants = reduced
    ? { hidden: {}, visible: {} }
    : { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } };

  const card: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden:  { opacity: 0, y: 32 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
      };

  return (
    <section id="projects" className="section-padding bg-background">
      <div className="container-narrow">

        <motion.div variants={heading} initial="hidden" whileInView="visible" viewport={VP}>
          <SectionHeading
            eyebrow="Projects"
            title="Featured Work"
            description="A selection of projects I've built — full-stack web applications from database to UI."
          />
        </motion.div>

        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
        >
          {featuredProjects.map((project) => (
            <motion.div key={project.id} variants={card} className="flex flex-col">
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-10 flex justify-center"
          variants={heading}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
        >
          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "gap-2 border-border/80 transition-all duration-200",
              "hover:border-primary/50 hover:bg-primary/5 hover:text-primary",
              "hover:shadow-[0_0_16px_var(--glow-primary)]",
            )}
          >
            View All Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
