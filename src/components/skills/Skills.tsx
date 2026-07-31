"use client";

import { motion, useReducedMotion, type Variants, type TargetAndTransition } from "framer-motion";
import { Code2, Server, Database, Sparkles, Wrench } from "lucide-react";
import type { FC, SVGProps } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SkillMarquee } from "@/components/ui/SkillMarquee";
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

  /* Split skills across two marquee rows for the opposing-direction effect.
     Derived from the actual groups so it adapts to however many exist. */
  const allSkills = skillGroups.flatMap((g) => g.skills);
  const splitAt   = Math.ceil(allSkills.length / 2);
  const row1      = allSkills.slice(0, splitAt);
  const row2      = allSkills.slice(splitAt);

  /* ── Framer Motion variants ── */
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

  const lift: TargetAndTransition = reduced
    ? {}
    : { y: -4, transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } };

  return (
    <section id="skills" className="section-padding bg-muted/40 dark:bg-muted/10">
      <div className="container-narrow">

        {/* Heading */}
        <motion.div variants={heading} initial="hidden" whileInView="visible" viewport={VP}>
          <SectionHeading
            eyebrow="Skills"
            title="What I Work With"
            description="A focused toolkit built for shipping quality products — from pixel-perfect frontends to solid, well-structured backends."
          />
        </motion.div>

        {/* ── Dual-row animated marquee ──
            aria-hidden: same skills are accessible in the category cards below.
            Row 1 scrolls left, Row 2 scrolls right — classic SaaS premium pattern. */}
        <div className="mb-16 space-y-3" aria-hidden="true">
          <SkillMarquee skills={row1} direction="left"  duration={32} />
          <SkillMarquee skills={row2} direction="right" duration={40} />
        </div>

        {/* ── Category cards ── */}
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
                whileHover={lift}
                className="group rounded-2xl border border-border bg-card p-6
                  transition-all duration-300
                  hover:border-primary/30
                  hover:shadow-[0_4px_24px_var(--glow-primary)]"
              >
                {/* Header */}
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl
                    bg-gradient-to-br from-primary/10 to-violet/10 text-primary
                    transition-all duration-300
                    group-hover:from-primary/20 group-hover:to-violet/20
                    group-hover:shadow-[0_0_16px_var(--glow-primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading font-semibold">{group.category}</h3>
                </div>

                {/* Skill chips */}
                <ul
                  className="flex flex-wrap gap-2"
                  role="list"
                  aria-label={`${group.category} skills`}
                >
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <span className="inline-block cursor-default select-none rounded-full
                        border border-border bg-secondary
                        px-3 py-1 text-xs font-medium text-secondary-foreground
                        transition-all duration-200
                        hover:border-primary/40 hover:bg-primary/10 hover:text-primary">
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
