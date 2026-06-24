"use client";

import { useRef, useState, useCallback } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  /**
   * How much the element is pulled toward the cursor.
   * 0.3 = 30% of the distance from center. Keep ≤ 0.5 to feel subtle.
   */
  strength?: number;
  className?: string;
}

/**
 * Wraps any element with a magnetic hover effect — the child
 * gently follows the cursor inside its bounding box.
 * No animation when the user prefers reduced motion.
 */
export function MagneticButton({
  children,
  strength = 0.3,
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [leaving, setLeaving] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      setOffset({
        x: (e.clientX - rect.left - rect.width / 2) * strength,
        y: (e.clientY - rect.top - rect.height / 2) * strength,
      });
      setLeaving(false);
    },
    [shouldReduceMotion, strength]
  );

  const handleMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
    setLeaving(true);
  }, []);

  if (shouldReduceMotion) {
    return <div className={cn("inline-flex", className)}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: leaving
          ? "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)"
          : "transform 0.1s linear",
        willChange: "transform",
      }}
      className={cn("inline-flex", className)}
    >
      {children}
    </div>
  );
}
