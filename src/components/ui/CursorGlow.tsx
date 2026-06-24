"use client";

import { useEffect, useRef, useState } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    /* Only enable on pointer: fine (real mouse, not touch) */
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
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
        style={{ transform: "translate(-9999px, -9999px)" }}
        className="absolute -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full
          bg-[radial-gradient(circle,oklch(0.72_0.18_193/0.07)_0%,transparent_70%)]
          transition-[opacity] duration-300"
      />
    </div>
  );
}
