"use client";

import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";

type LoadingScreenProps = {
  /** Called once the load sequence finishes. */
  onComplete: () => void;
};

/**
 * Fullscreen premium loading screen. Plays a golden monogram reveal with a
 * 0→100 counter and progress line, then a split-curtain reveal into the page.
 */
export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        // Brief hold so the final number reads before the curtain splits.
        window.setTimeout(onComplete, 380);
      },
    });
    return () => controls.stop();
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0.6, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } }}
      aria-hidden
    >
      {/* Top curtain */}
      <motion.div
        exit={{ y: "-100%", transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } }}
        className="absolute inset-x-0 top-0 h-1/2 bg-void"
      />
      {/* Bottom curtain */}
      <motion.div
        exit={{ y: "100%", transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-void"
      />

      {/* Center content */}
      <motion.div
        exit={{ opacity: 0, y: -30, transition: { duration: 0.5, ease: "easeIn" } }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center"
      >
        {/* Pulsing monogram */}
        <div className="relative mb-8 grid size-24 place-items-center">
          <motion.span
            className="absolute inset-0 rounded-full bg-gold/20 blur-2xl"
            animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <svg viewBox="0 0 48 48" className="relative size-full">
            <defs>
              <linearGradient id="load-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8a6a2f" />
                <stop offset="50%" stopColor="#e9d5a3" />
                <stop offset="100%" stopColor="#c9a86a" />
              </linearGradient>
            </defs>
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="url(#load-gold)"
              strokeWidth="1.4"
            />
            <motion.path
              d="M18 35 V12 M18 15 H22.5 A6.4 6.4 0 0 1 22.5 27 H18"
              fill="none"
              stroke="url(#load-gold)"
              strokeWidth="2.1"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
            <circle cx="29" cy="17.5" r="1.2" fill="#f5edda" />
          </svg>
        </div>

        <span className="mb-3 block font-display text-4xl uppercase tracking-[0.3em] text-champagne sm:text-5xl">
          Porsche
        </span>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 font-mono text-[0.62rem] uppercase tracking-[0.5em] text-gold"
        >
          The Dream — Realised
        </motion.p>

        {/* Counter + progress */}
        <div className="flex items-center gap-6">
          <span className="display-hero text-7xl tabular-nums text-champagne sm:text-8xl">
            {count}
            <span className="text-3xl text-gold">%</span>
          </span>
        </div>

        <div className="mt-8 h-px w-56 overflow-hidden bg-white/10 sm:w-72">
          <motion.div
            className="h-full bg-gradient-to-r from-gold-deep via-gold to-gold-light"
            style={{ width: `${count}%` }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}