"use client";

import { motion } from "framer-motion";
import { scrollToTarget } from "@/lib/lenis";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Animated scroll indicator pinned to the bottom of the hero.
 * Clicking it glides the user to the next section via Lenis.
 */
export default function ScrollIndicator() {
  const reduce = prefersReducedMotion();

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.8 }}
      onClick={() => scrollToTarget("#top")}
      className="group absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-mist transition-colors duration-300 hover:text-champagne"
      aria-label="Scroll to next section"
    >
      <span className="font-mono text-[0.6rem] uppercase tracking-[0.42em]">
        Explore
      </span>

      {/* Mouse */}
      <div className="relative flex h-11 w-7 items-start justify-center rounded-full border border-gold/40 pt-2">
        {/* Pulsing ring */}
        {!reduce && (
          <span className="absolute inset-0 rounded-full border border-gold/40" style={{ animation: "pulse-ring 2.4s ease-out infinite" }} />
        )}
        <motion.span
          className="h-2 w-[3px] rounded-full bg-gold"
          animate={reduce ? {} : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
          transition={reduce ? {} : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.button>
  );
}