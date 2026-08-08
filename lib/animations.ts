import type { Variants } from "framer-motion";

/** Shared luxury easing (mutable tuple framer-motion accepts). */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Shared transition durations. */
export const DURATION = {
  fast: 0.4,
  base: 0.7,
  slow: 1.1,
  slower: 1.6,
} as const;

/** Container that staggers its children. */
export const staggerContainer = (stagger = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Fade + translate up. */
export const fadeUp = (distance = 32): Variants => ({
  hidden: { opacity: 0, y: distance },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE },
  },
});

/** Fade in. */
export const fadeIn = (): Variants => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DURATION.base, ease: EASE } },
});

/** Letter-by-letter mask reveal for display headings. */
export const letterReveal = (): Variants => ({
  hidden: { opacity: 0, y: "110%", rotateX: -40 },
  show: {
    opacity: 1,
    y: "0%",
    rotateX: 0,
    transition: { duration: 0.85, ease: EASE },
  },
});

/** Line mask reveal (overflow hidden wrapper + inner translate). */
export const lineReveal = (): Variants => ({
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: EASE } },
});
