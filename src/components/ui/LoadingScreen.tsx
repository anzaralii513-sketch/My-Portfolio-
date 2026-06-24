"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 750);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ position: "fixed", inset: 0, zIndex: 99999, display: "flex", alignItems: "center", justifyContent: "center", background: "#0d0d14" }}
          aria-hidden="true"
        >
          {/* Letter mark */}
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1,    opacity: 1 }}
            exit={{    scale: 1.05, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.21, 0.45, 0.15, 1] }}
            style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            {/* Pulsing ring */}
            <motion.div
              animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.1, 0.5] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute",
                width: 72,
                height: 72,
                borderRadius: "50%",
                border: "1.5px solid #20d4c8",
              }}
            />
            {/* Letter A */}
            <span
              style={{
                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                fontSize: 44,
                fontWeight: 900,
                color: "#20d4c8",
                letterSpacing: "-0.02em",
                lineHeight: 1,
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
