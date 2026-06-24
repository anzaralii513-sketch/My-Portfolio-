import { cn } from "@/lib/utils";

/* Deterministic positions — no Math.random() to avoid hydration mismatches */
const PARTICLES: Array<{
  left: string;
  top: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
}> = [
  { left: "8%",  top: "15%", size: "5px", duration: "9s",  delay: "0s",    opacity: 0.6 },
  { left: "20%", top: "72%", size: "3px", duration: "12s", delay: "1.5s",  opacity: 0.4 },
  { left: "35%", top: "30%", size: "4px", duration: "8s",  delay: "3s",    opacity: 0.5 },
  { left: "50%", top: "60%", size: "6px", duration: "11s", delay: "0.8s",  opacity: 0.35 },
  { left: "65%", top: "20%", size: "3px", duration: "10s", delay: "2.2s",  opacity: 0.55 },
  { left: "75%", top: "80%", size: "5px", duration: "13s", delay: "4s",    opacity: 0.3 },
  { left: "88%", top: "45%", size: "4px", duration: "9s",  delay: "1s",    opacity: 0.5 },
  { left: "12%", top: "50%", size: "3px", duration: "14s", delay: "2.5s",  opacity: 0.45 },
  { left: "42%", top: "85%", size: "5px", duration: "10s", delay: "3.5s",  opacity: 0.4 },
  { left: "58%", top: "10%", size: "6px", duration: "8s",  delay: "0.3s",  opacity: 0.6 },
  { left: "82%", top: "65%", size: "3px", duration: "12s", delay: "1.8s",  opacity: 0.35 },
  { left: "28%", top: "40%", size: "4px", duration: "11s", delay: "4.5s",  opacity: 0.5 },
  { left: "70%", top: "35%", size: "5px", duration: "9s",  delay: "2s",    opacity: 0.45 },
  { left: "5%",  top: "88%", size: "3px", duration: "13s", delay: "0.5s",  opacity: 0.3 },
  { left: "93%", top: "25%", size: "4px", duration: "10s", delay: "3.2s",  opacity: 0.55 },
  { left: "47%", top: "55%", size: "6px", duration: "8s",  delay: "1.2s",  opacity: 0.4 },
  { left: "16%", top: "28%", size: "3px", duration: "11s", delay: "4.8s",  opacity: 0.5 },
  { left: "62%", top: "75%", size: "5px", duration: "14s", delay: "2.8s",  opacity: 0.35 },
  { left: "38%", top: "12%", size: "4px", duration: "9s",  delay: "0.6s",  opacity: 0.6 },
  { left: "85%", top: "90%", size: "3px", duration: "12s", delay: "3.8s",  opacity: 0.3 },
];

export function HeroFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/40 dark:to-primary/10" />

      {/* Radial glow — stronger in dark mode */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 75% 40%, color-mix(in oklch, var(--primary) 10%, transparent), transparent)",
        }}
      />

      {/* Particle dots — animation is CSS-driven so prefers-reduced-motion
          disabling happens at the stylesheet level with zero JS involvement */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="hero-particle absolute block rounded-full bg-primary"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `particle-bob ${p.duration} ${p.delay} ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}
