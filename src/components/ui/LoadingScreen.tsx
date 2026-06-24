"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function LoadingScreen() {
  const [visible, setVisible]   = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    /* Shorter hold for users who prefer reduced motion */
    const t = setTimeout(() => setVisible(false), reduced ? 200 : 750);
    return () => clearTimeout(t);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: reduced ? 0 : -6 }}
          transition={{ duration: reduced ? 0.1 : 0.4, ease: "easeOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "oklch(0.086 0.016 272)",
          }}
          aria-hidden="true"
        >
          {/* Letter mark */}
          <motion.div
            initial={{ scale: reduced ? 1 : 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{    scale: reduced ? 1 : 1.06, opacity: 0 }}
            transition={{ duration: reduced ? 0.1 : 0.35, ease: [0.21, 0.45, 0.15, 1] }}
            style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            {/* Outer pulsing ring — indigo, skipped when reduced */}
            {!reduced && (
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.45, 0.08, 0.45] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  position: "absolute",
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  border: "1px solid oklch(0.675 0.220 272)",
                }}
              />
            )}
            {/* Inner static ring — violet */}
            <div
              style={{
                position: "absolute",
                width: 60,
                height: 60,
                borderRadius: "50%",
                border: "1.5px solid oklch(0.652 0.232 293 / 0.6)",
              }}
            />
            {/* Letter A — gradient via CSS background-clip */}
            <span
              style={{
                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: "-0.02em",
                lineHeight: 1,
                background: "linear-gradient(135deg, oklch(0.675 0.220 272) 0%, oklch(0.652 0.232 293) 50%, oklch(0.750 0.185 295) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              A
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
