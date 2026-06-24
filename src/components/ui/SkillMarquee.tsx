"use client";

import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SkillMarqueeProps {
  skills: Array<{ name: string }>;
  /** Scroll direction — "right" reverses the animation. */
  direction?: "left" | "right";
  /** Duration of one full pass in seconds. */
  duration?: number;
  className?: string;
}

/**
 * Infinite auto-scrolling marquee of skill chips.
 * Production pattern (matches 21st.dev marquee components):
 *   - List is doubled so the loop is seamless at -50% translate.
 *   - Edge fade via CSS mask-image (GPU composited, no DOM nodes).
 *   - Hover over any chip pauses the whole track.
 *   - Reduced-motion: renders a static wrapping flex grid instead.
 *   - Marked aria-hidden — accessible content lives in the category cards below.
 */
export function SkillMarquee({
  skills,
  direction = "left",
  duration = 35,
  className,
}: SkillMarqueeProps) {
  const reduced = useReducedMotion();

  /* Reduced-motion: static chips, fully accessible */
  if (reduced) {
    return (
      <div
        className={cn("flex flex-wrap justify-center gap-2", className)}
        aria-hidden="true"
      >
        {skills.map((s, i) => (
          <Chip key={i} name={s.name} />
        ))}
      </div>
    );
  }

  /* Duplicate list → seamless infinite loop */
  const items = [...skills, ...skills];

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        /* Edge fade masks — progressively reveal / hide chips */
        "[mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]",
        "[-webkit-mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)]",
        className
      )}
      aria-hidden="true"
    >
      <div
        className="flex w-max gap-3"
        style={{
          animation: `marquee ${duration}s linear infinite`,
          animationDirection: direction === "right" ? "reverse" : "normal",
          /* Pause on hover — any chip hover triggers parent :hover in CSS */
          willChange: "transform",
        }}
        /* Tailwind can't apply :hover animation-play-state reliably cross-browser
           in v4 yet, so we use inline onMouse* for the pause toggle */
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLDivElement).style.animationPlayState = "paused")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLDivElement).style.animationPlayState = "running")
        }
      >
        {items.map((s, i) => (
          <Chip key={i} name={s.name} />
        ))}
      </div>
    </div>
  );
}

function Chip({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary/40 hover:bg-primary/5 hover:text-primary cursor-default select-none">
      {name}
    </span>
  );
}
