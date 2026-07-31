"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Download, Mail, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { HeroFallback } from "./HeroFallback";
import { GradientMesh } from "@/components/ui/GradientMesh";
import { AnimatedGradientText } from "@/components/ui/AnimatedGradientText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useMediaQuery } from "@/hooks/use-media-query";
import { siteConfig, GITHUB_URL, LINKEDIN_URL, EMAIL } from "@/data/site";
import { cn } from "@/lib/utils";

/* ─── Lazy-load the heavy R3F scene — never runs on server ─── */
const Scene3D = dynamic(
  () => import("./Scene3D").then((m) => m.Scene3D),
  {
    ssr: false,
    /* Show the CSS fallback while the JS chunk downloads */
    loading: () => <HeroFallback />,
  }
);

/* ─── Inline SVGs (lucide-react v1 dropped brand icons) ─── */
function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ─── Framer Motion variants ─── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.21, 0.45, 0.15, 1.0] } },
};

const staticItem = { hidden: {}, visible: {} };

export function Hero() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const shouldReduceMotion = useReducedMotion();

  /*
   * Show the R3F 3D scene only when:
   *   • not mobile (spares battery / GPU on phones)
   *   • user has NOT requested reduced motion
   * In all other cases the CSS HeroFallback is shown.
   * useMediaQuery starts as `false` (SSR-safe), so HeroFallback
   * is always the initial render — no JS required.
   */
  const show3D = !isMobile && !shouldReduceMotion;

  /* Disable entrance animations when user prefers reduced motion */
  const item = shouldReduceMotion ? staticItem : itemVariants;

  return (
    <section
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-grid"
      aria-labelledby="hero-heading"
    >
      {/* ── Layer 0: ambient gradient mesh blobs (GPU-only, reduced-motion off via CSS) ── */}
      <GradientMesh />

      {/* ── Layer 1: visual background ── */}

      {/* CSS fallback — covers full background on mobile / reduced-motion */}
      {!show3D && <HeroFallback />}

      {/* Top-right radial glow — behind 3D scene, adds depth on desktop */}
      {show3D && (
        <div
          className="pointer-events-none absolute right-0 top-0 h-[70%] w-[55%]"
          style={{
            background:
              "radial-gradient(ellipse at 80% 15%, var(--glow-secondary) 0%, transparent 65%)",
          }}
          aria-hidden="true"
        />
      )}

      {/* 3D canvas — right portion of viewport, transparent so bg shows through */}
      {show3D && (
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[58%]">
          <Scene3D />
        </div>
      )}

      {/* Left-side gradient veil for text legibility when 3D is active */}
      {show3D && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, var(--background) 42%, color-mix(in oklch, var(--background) 60%, transparent) 65%, transparent 80%)",
          }}
        />
      )}

      {/* ── Layer 2: content ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-28 lg:pt-32">
        <motion.div
          className="max-w-xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Availability badge — glass pill with animated ping dot */}
          <motion.div variants={item} className="mb-6">
            <span className="inline-flex items-center gap-2 glass-card rounded-full px-4 py-1.5 text-sm font-medium text-primary">
              {/* Ping dot — collapses to static when reduced motion is preferred */}
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Available for opportunities
            </span>
          </motion.div>

          {/* Name — animated indigo → violet → violet-light gradient */}
          <motion.h1
            id="hero-heading"
            variants={item}
            className="mb-4 font-heading text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m{" "}
            <AnimatedGradientText>Anzar Ali</AnimatedGradientText>
          </motion.h1>

          {/* Title */}
          <motion.p
            variants={item}
            className="mb-4 font-heading text-xl font-semibold text-muted-foreground sm:text-2xl"
          >
            Full Stack Developer
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="mb-10 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {siteConfig.tagline}
          </motion.p>

          {/* CTAs — wrapped in MagneticButton for subtle hover pull */}
          <motion.div
            variants={item}
            className="mb-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
              <Link
                href="/projects"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "gap-2 px-6 h-11 text-sm font-medium",
                  "shadow-[0_0_20px_var(--glow-primary)] hover:shadow-[0_0_32px_var(--glow-primary)] transition-shadow"
                )}
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <a
                href="/resume.pdf"
                download
                aria-label="Download CV as PDF"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "gap-2 px-6 h-11 text-sm font-medium"
                )}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            </MagneticButton>
          </motion.div>

          {/* Social row */}
          <motion.div
            variants={item}
            className="flex items-center gap-4"
          >
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className={cn(
                "text-muted-foreground hover:text-primary transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
                "hover:drop-shadow-[0_0_8px_var(--glow-primary)]"
              )}
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            {LINKEDIN_URL && (
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className={cn(
                  "text-muted-foreground hover:text-primary transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
                  "hover:drop-shadow-[0_0_8px_var(--glow-primary)]"
                )}
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            )}
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Send email"
              className={cn(
                "text-muted-foreground hover:text-primary transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
                "hover:drop-shadow-[0_0_8px_var(--glow-primary)]"
              )}
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>

            <div className="mx-1 h-4 w-px bg-border" aria-hidden="true" />

            <span className="text-sm text-muted-foreground select-all">
              {EMAIL}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue — hidden for reduced-motion users */}
      {!shouldReduceMotion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground"
          aria-hidden="true"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.div>
      )}
    </section>
  );
}
