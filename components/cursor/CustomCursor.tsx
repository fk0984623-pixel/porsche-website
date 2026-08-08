"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Bespoke luxury cursor: a precise gold dot plus a trailing glass ring.
 * The ring expands and fills with gold when hovering interactive elements.
 * Native cursor is hidden only where fine pointers exist; the ring starts
 * offscreen on touch / coarse devices and never interferes.
 */
export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const reduced = prefersReducedMotion();

  // Instant dot position.
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  // Spring-smoothed ring position.
  const ringX = useSpring(dotX, { stiffness: 260, damping: 26, mass: 0.6 });
  const ringY = useSpring(dotY, { stiffness: 260, damping: 26, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || reduced) return;

    document.body.dataset.customCursor = "on";

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      const target = e.target as Element | null;
      setHovering(
        !!target?.closest(
          "a, button, [role='button'], [data-cursor='pointer'], input, textarea"
        )
      );
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      dotX.set(-100);
      dotY.set(-100);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      delete document.body.dataset.customCursor;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [dotX, dotY, reduced]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
      aria-hidden
    >
      {/* Trailing ring */}
      <motion.div style={{ x: ringX, y: ringY }} className="absolute -top-4 -left-4">
        <motion.div
          animate={{
            scale: pressed ? 0.8 : hovering ? 2.1 : 1,
            opacity: hovering ? 1 : 0.55,
            backgroundColor: hovering
              ? "rgba(201,168,106,0.12)"
              : "rgba(201,168,106,0)",
            borderColor: hovering
              ? "rgba(233,213,163,0.9)"
              : "rgba(201,168,106,0.6)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="flex size-8 items-center justify-center rounded-full border"
        />
      </motion.div>

      {/* Precise dot */}
      <motion.div style={{ x: dotX, y: dotY }} className="absolute -left-[3px] -top-[3px]">
        <motion.div
          animate={{ scale: hovering ? 0.4 : 1 }}
          className="size-1.5 rounded-full bg-gold-light"
        />
      </motion.div>
    </div>
  );
}