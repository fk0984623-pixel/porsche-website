"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Horizontal offset hint for a subtle rise. */
  delay?: number;
  y?: number;
};

/**
 * Scroll-triggered reveal wrapper (fade + rise) with optional delay.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 36,
}: RevealProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay },
        },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}