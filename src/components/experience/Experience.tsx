"use client";

import { motion, useReducedMotion, type Variants, type TargetAndTransition } from "framer-motion";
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

  /* Per-item entrance: fade-up + slight x slide from left */
  const itemV = (i: number): Variants =>
    reduced
      ? { hidden: {}, visible: {} }
      : {
          hidden:  { opacity: 0, y: 28, x: -8 },
          visible: {
            opacity: 1, y: 0, x: 0,
            transition: { duration: 0.55, delay: i * 0.14, ease: EASE },
          },
        };

  /* Dot scale-in — staggers behind the item entrance */
  const dotV = (i: number): Variants =>
    reduced
      ? { hidden: {}, visible: {} }
      : {
          hidden:  { scale: 0, opacity: 0 },
          visible: {
            scale: 1, opacity: 1,
            transition: { duration: 0.38, delay: i * 0.14 + 0.08, ease: [0.16, 1, 0.3, 1] },
          },
        };

  /* Subtle rightward nudge on hover — reinforces timeline directionality */
  const itemHover: TargetAndTransition = reduced
    ? {}
    : { x: 4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } };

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

          {/* ── Glow connector — structural line + blurred glow layer ── */}
          <div
            className="absolute left-[1.1875rem] top-6"
            style={{ height: "calc(100% - 3rem)" }}
            aria-hidden="true"
          >
            {/* Structural gradient line */}
            <div className="absolute inset-0 w-px bg-gradient-to-b from-primary/70 via-violet/40 to-transparent" />
            {/* Blurred glow overlay */}
            <div
              className="absolute inset-0 -translate-x-px w-[3px] bg-gradient-to-b from-primary/30 via-violet/20 to-transparent"
              style={{ filter: "blur(2px)" }}
            />
          </div>

          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              variants={itemV(i)}
              initial="hidden"
              whileInView="visible"
              viewport={VP}
              whileHover={itemHover}
              className="relative flex gap-7 pb-14 last:pb-0"
            >
              {/* ── Animated dot marker ── */}
              <div className="relative z-10 mt-0.5 shrink-0">
                <motion.div
                  variants={dotV(i)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VP}
                  className="flex h-10 w-10 items-center justify-center rounded-full
                    border-2 border-primary/40 bg-background ring-4 ring-background
                    shadow-[0_0_0_3px_var(--glow-primary),0_0_12px_var(--glow-primary)]"
                >
                  {/* Gradient core dot */}
                  <div className="h-3 w-3 rounded-full bg-gradient-to-br from-primary to-violet" />
                </motion.div>
              </div>

              {/* ── Content ── */}
              <div className="flex-1 pt-0.5">
                {/* Year pill — gradient badge */}
                <span className="inline-flex items-center rounded-full
                  border border-primary/20
                  bg-gradient-to-r from-primary/10 to-violet/10
                  px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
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
