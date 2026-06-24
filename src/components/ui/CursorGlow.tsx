"use client";

import { useEffect, useRef, useState } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    /* Only enable on real mouse — skip touch devices and users who prefer reduced motion */
    const mq      = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq.matches || reduced.matches) return;
    setEnabled(true);

    /* Update position directly via DOM to avoid React re-renders */
    function move(e: MouseEvent) {
      if (!glowRef.current) return;
      glowRef.current.style.transform =
        `translate(${e.clientX}px, ${e.clientY}px)`;
    }

    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9997] overflow-hidden"
    >
      <div
        ref={glowRef}
        /* Start off-screen so there's no flash at 0,0 on mount */
        style={{
          transform: "translate(-9999px, -9999px)",
          background: "radial-gradient(circle, var(--glow-primary) 0%, transparent 70%)",
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full
          transition-[opacity] duration-300"
      />
    </div>
  );
}
