"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { experience } from "@/data/experience";

const EASE: [number, number, number, number] = [0.21, 0.45, 0.15, 1.0];
const VP   = { once: true, margin: "-60px" as const };

export function Experience() {
  const reduced = useReducedMotion();

  const heading: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden:  { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      };

  /* Returns per-item variants with staggered delay baked in */
  const itemV = (i: number): Variants =>
    reduced
      ? { hidden: {}, visible: {} }
      : {
          hidden:  { opacity: 0, y: 28, x: -8 },
          visible: {
            opacity: 1, y: 0, x: 0,
            transition: { duration: 0.55, delay: i * 0.12, ease: EASE },
          },
        };

  return (
    <section id="experience" className="section-padding bg-background">
      <div className="container-narrow">

        {/* Heading */}
        <motion.div variants={heading} initial="hidden" whileInView="visible" viewport={VP}>
          <SectionHeading
            eyebrow="Journey"
            title="How I Got Here"
            description="Three years, three evolutions — from web fundamentals to AI engineering to SaaS."
          />
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-2xl">

          {/* Vertical connecting line */}
          <div
            className="absolute left-[1.1875rem] top-5 w-px bg-gradient-to-b from-primary/60 via-primary/25 to-transparent"
            style={{ height: "calc(100% - 2.5rem)" }}
            aria-hidden="true"
          />

          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              variants={itemV(i)}
              initial="hidden"
              whileInView="visible"
              viewport={VP}
              className="relative flex gap-7 pb-14 last:pb-0"
            >
              {/* Dot marker */}
              <div className="relative z-10 mt-0.5 shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary/35 bg-background ring-4 ring-background">
                  <div className="h-3 w-3 rounded-full bg-primary" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pt-0.5">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                  {item.year}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold tracking-tight sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
