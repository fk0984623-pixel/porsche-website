"use client";

import {
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { prefersReducedMotion } from "@/lib/utils";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** How strongly the element is attracted to the cursor (0–1). */
  strength?: number;
  style?: CSSProperties;
};

/**
 * Wraps content with a magnetic pull toward the cursor.
 * No-op on touch devices and when reduced motion is preferred.
 */
export default function Magnetic({
  children,
  className,
  strength = 0.35,
  style,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 160, damping: 14, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 160, damping: 14, mass: 0.2 });
  const disabled = typeof window !== "undefined"
    && (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion());

  if (disabled) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY, ...style }}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
        y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}