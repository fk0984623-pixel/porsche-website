"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type PageTransitionProps = {
  children: ReactNode;
};

/**
 * Premium page transition wrapper. On every route change a full-screen
 * curtain (fade + scale + blur) sweeps across the viewport using a
 * framer-motion AnimatePresence keyed on the pathname. The effect is
 * disabled for users who prefer reduced motion.
 */
export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [isReduced] = useState(
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  return (
    <>
      <AnimatePresence initial={false}>
        <motion.div
          key={pathname}
          initial={isReduced ? undefined : { opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={isReduced ? undefined : {
            opacity: [1, 0.4, 0],
            scale: [1, 1.05, 1.1],
            filter: "blur(0px) blur(8px)",
            transition: { duration: 0.55, ease: EASE },
          }}
          animate={isReduced ? undefined : { opacity: 0, scale: 1, filter: "blur(8px)" }}
        >
          {isReduced ? null : (
            <motion.div
              className="pointer-events-none fixed inset-0 z-[200] bg-void"
              initial={{ transformOrigin: "0% 0%" }}
              exit={{
                transformOrigin: "100% 100%",
                scale: [1, 1, 0],
                transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
              }}
            />
          )}
        </motion.div>
      </AnimatePresence>
      {children}
    </>
  );
}