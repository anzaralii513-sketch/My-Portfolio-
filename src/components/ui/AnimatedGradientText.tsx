import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface AnimatedGradientTextProps {
  children: ReactNode;
  className?: string;
  /**
   * Use "static" for a fixed gradient without the shift animation.
   * Useful when prefers-reduced-motion is handled at the CSS level
   * but you still want the gradient fill.
   */
  variant?: "animated" | "static";
}

/**
 * Renders children with an indigo→violet→violet-light gradient fill.
 * The "animated" variant (default) slowly cycles the gradient via CSS.
 * prefers-reduced-motion collapses the animation in globals.css.
 */
export function AnimatedGradientText({
  children,
  className,
  variant = "animated",
}: AnimatedGradientTextProps) {
  return (
    <span
      className={cn(
        variant === "animated" ? "animated-gradient-text" : "gradient-text",
        className
      )}
    >
      {children}
    </span>
  );
}
