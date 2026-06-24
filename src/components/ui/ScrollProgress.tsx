"use client";

import { useEffect, useRef, useState } from "react";

export function ScrollProgress() {
  const barRef   = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    /* Don't render the bar when user prefers reduced motion */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive(true);

    function update() {
      const scrolled = window.scrollY;
      const total    = document.documentElement.scrollHeight - window.innerHeight;
      const pct      = total > 0 ? (scrolled / total) * 100 : 0;
      if (barRef.current) barRef.current.style.width = `${pct}%`;
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[9998] h-[2px] bg-transparent pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full transition-none will-change-[width]"
        style={{
          width: "0%",
          background:
            "linear-gradient(to right, oklch(0.558 0.258 272), oklch(0.623 0.195 291), oklch(0.696 0.196 295))",
        }}
      />
    </div>
  );
}
