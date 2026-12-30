"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setDone(true);
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="keydab-preloader"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0A0A0A] text-[#F4F2ED]"
        >
          <div className="flex items-baseline gap-1">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl sm:text-7xl tracking-[-0.04em]"
            >
              KEYDAB
            </motion.span>
            <motion.span
              initial={{ y: -90, scale: 0.6, opacity: 0 }}
              animate={{
                y: [ -90, 0, -24, 0, -7, 0 ],
                scale: [0.6, 1.15, 0.95, 1.05, 1, 1],
                opacity: 1,
              }}
              transition={{
                duration: 0.72,
                times: [0, 0.42, 0.62, 0.78, 0.9, 1],
                ease: "easeOut",
              }}
              className="inline-block h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 rounded-full bg-[#FF1E1E]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
