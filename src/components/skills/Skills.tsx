"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Code2, Server, Database, Sparkles, Wrench } from "lucide-react";
import type { FC, SVGProps } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { skillGroups } from "@/data/skills";

type Icon = FC<SVGProps<SVGSVGElement> & { className?: string }>;

const ICONS: Record<string, Icon> = {
  Frontend: Code2,
  Backend:  Server,
  Database: Database,
  AI:       Sparkles,
  Tools:    Wrench,
};

const EASE: [number, number, number, number] = [0.21, 0.45, 0.15, 1.0];
const VP   = { once: true, margin: "-60px" as const };

export function Skills() {
  const reduced = useReducedMotion();

  const heading: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden:  { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      };

  const container: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden:  {},
        visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
      };

  const card: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden:  { opacity: 0, y: 28 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
      };

  return (
    <section id="skills" className="section-padding bg-muted/40 dark:bg-muted/10">
      <div className="container-narrow">

        {/* Heading */}
        <motion.div variants={heading} initial="hidden" whileInView="visible" viewport={VP}>
          <SectionHeading
            eyebrow="Skills"
            title="What I Work With"
            description="A focused toolkit built for shipping quality products — from pixel-perfect frontends to intelligent AI backends."
          />
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
        >
          {skillGroups.map((group) => {
            const Icon = ICONS[group.category] ?? Wrench;
            return (
              <motion.article
                key={group.category}
                variants={card}
                className="group rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:border-primary/40 hover:shadow-md"
              >
                {/* Header */}
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading font-semibold">{group.category}</h3>
                </div>

                {/* Skill chips */}
                <ul className="flex flex-wrap gap-2" role="list" aria-label={`${group.category} skills`}>
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <span className="inline-block rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary">
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
