"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { SectionHeading } from "@/components/shared/SectionHeading";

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

export function About() {
  const reduced = useReducedMotion();

  const fadeUp: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden:  { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0,
                   transition: { duration: 0.6, ease: EASE } },
      };

  const stagger: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden:  {},
        visible: { transition: { staggerChildren: 0.12 } },
      };

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-narrow">

        {/* Heading */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VP}>
          <SectionHeading
            eyebrow="About Me"
            title="Who I Am"
            description="A developer who loves building things at the intersection of great web engineering and intelligent AI."
          />
        </motion.div>

        {/* Two-column body */}
        <div className="grid gap-14 lg:grid-cols-5 lg:gap-20 items-start">

          {/* Bio paragraphs */}
          <motion.div
            className="lg:col-span-3 space-y-5"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={VP}
          >
            {BIO.map((text, i) => (
              <motion.p key={i} variants={fadeUp} className="leading-relaxed text-muted-foreground">
                {text}
              </motion.p>
            ))}
          </motion.div>

          {/* Code-style info card */}
          <motion.div
            className="lg:col-span-2"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VP}
          >
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              {/* Traffic-light bar */}
              <div className="mb-5 flex items-center gap-1.5 pb-4 border-b border-border">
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
                <p><span className="text-muted-foreground">{"}"}</span></p>
              </div>

              {/* Availability */}
              <div className="mt-5 flex items-center gap-2 border-t border-border pt-5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" aria-hidden="true" />
                <span className="text-sm text-muted-foreground">Open to opportunities</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
