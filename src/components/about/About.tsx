"use client";

import { motion, useReducedMotion, type Variants, type TargetAndTransition } from "framer-motion";
import { Layers } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

/* ── Content (data unchanged) ── */
const BIO: string[] = [
  "I'm Anzar Ali — an AI Engineer and Full Stack Developer who went from writing first lines of code in 2024 to shipping production AI-powered applications today.",
  "I started with web fundamentals and progressed quickly through React, Next.js, and Node.js, building full-stack projects with real databases and REST APIs. In 2025 I expanded into AI engineering — integrating OpenAI and Claude APIs, building LangChain-powered retrieval pipelines, and putting AI to work on problems real users care about.",
  "Today I'm focused on building scalable SaaS products: combining solid full-stack engineering with intelligent AI capabilities to create things people pay for.",
];

const INFO_ROWS: { label: string; value: string }[] = [
  { label: "started",  value: "2024"           },
  { label: "focus",    value: "Full Stack + AI" },
  { label: "building", value: "SaaS products"   },
  { label: "status",   value: "Available"       },
];

const EASE: [number, number, number, number] = [0.21, 0.45, 0.15, 1.0];
const VP   = { once: true, margin: "-80px" as const };

/* ── Bento card base classes ── */
const CARD_BASE =
  "relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300";

export function About() {
  const reduced = useReducedMotion();

  /* Derive a lookup so card content reads cleanly */
  const info = Object.fromEntries(INFO_ROWS.map((r) => [r.label, r.value]));

  /* ── Framer Motion variants ── */
  const fadeUp: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden:  { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
      };

  const stagger: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden:  {},
        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
      };

  /* Subtle card lift — collapses when user prefers reduced motion */
  const lift: TargetAndTransition = reduced
    ? {}
    : { y: -4, transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } };

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-narrow">

        {/* Heading */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VP}>
          <SectionHeading
            eyebrow="About Me"
            title="Who I Am"
            description="A developer who loves building things at the intersection of great web engineering and intelligent AI."
            align="left"
          />
        </motion.div>

        {/* ── Bento grid ──
            lg layout (3 cols, 2 rows):
              [Bio card — 2 cols]        [Code card — 1 col, 2 rows]
              [Building card — 1 col]    [Status card — 1 col]
        */}
        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
        >

          {/* ── 1. Bio card (wide) ── */}
          <motion.article
            variants={fadeUp}
            whileHover={lift}
            className={`${CARD_BASE} p-7 lg:col-span-2 lg:p-8 hover:border-primary/25`}
          >
            {/* Decorative corner glow */}
            <div
              className="pointer-events-none absolute right-0 top-0 h-48 w-48 opacity-60"
              style={{
                background:
                  "radial-gradient(ellipse at 80% 10%, var(--glow-primary), transparent 70%)",
              }}
              aria-hidden="true"
            />
            <div className="relative">
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-primary/60">
                // about
              </p>
              <div className="space-y-4">
                {BIO.map((text, i) => (
                  <p key={i} className="leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </motion.article>

          {/* ── 2. anzar.ts code card (tall — spans 2 rows on lg) ── */}
          <motion.article
            variants={fadeUp}
            whileHover={lift}
            className={`${CARD_BASE} p-6 sm:col-span-2 lg:col-span-1 lg:row-span-2
              hover:border-primary/30 hover:shadow-[0_0_32px_var(--glow-primary)]`}
          >
            {/* Traffic-light bar */}
            <div className="mb-5 flex items-center gap-1.5 border-b border-border pb-4">
              <span className="h-3 w-3 rounded-full bg-red-400/70"    aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-green-400/70"  aria-hidden="true" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">anzar.ts</span>
            </div>

            {/* Pseudo-code */}
            <div className="space-y-1 font-mono text-sm leading-6">
              <p>
                <span className="text-primary">const</span>{" "}
                <span className="text-foreground">me</span>{" "}
                <span className="text-muted-foreground">= {"{"}</span>
              </p>
              {INFO_ROWS.map(({ label, value }) => (
                <p key={label} className="pl-4">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-primary">&quot;{value}&quot;</span>
                  <span className="text-muted-foreground">,</span>
                </p>
              ))}
              <p>
                <span className="text-muted-foreground">{"}"}</span>
              </p>
            </div>

            {/* Availability indicator */}
            <div className="mt-5 flex items-center gap-2 border-t border-border pt-5">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              <span className="text-sm text-muted-foreground">Open to opportunities</span>
            </div>
          </motion.article>

          {/* ── 3. Currently Building card ── */}
          <motion.article
            variants={fadeUp}
            whileHover={lift}
            className={`${CARD_BASE} border-primary/20 p-6 hover:border-primary/40`}
          >
            {/* Gradient background fill */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary/[0.07] via-transparent to-violet/[0.10]"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-violet/20 text-primary">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Currently Building
              </p>
              <p className="font-heading text-xl font-bold">{info["building"]}</p>
              <p className="mt-2 text-sm text-muted-foreground">{info["focus"]}</p>
            </div>
          </motion.article>

          {/* ── 4. Status card ── */}
          <motion.article
            variants={fadeUp}
            whileHover={lift}
            className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-primary/30"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Status
              </span>
            </div>
            <p className="font-heading text-2xl font-bold gradient-text">
              {info["status"]}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Coding since {info["started"]}
            </p>
          </motion.article>

        </motion.div>
      </div>
    </section>
  );
}
