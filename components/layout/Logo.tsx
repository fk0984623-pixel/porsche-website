"use client";

import { motion } from "framer-motion";
import { scrollToTarget } from "@/lib/lenis";

/**
 * Premium animated logo — a hand-drawn gold "A" monogram inside a
 * thin ring, with a pulsing halo. Marks the marque across the site.
 */
export default function Logo() {
  return (
    <a
      href="#top"
      onClick={(e) => { e.preventDefault(); scrollToTarget("#top"); }}
      aria-label="Porsche — home"
      className="group relative z-10 flex items-center gap-3"
    >
      {/* Mark */}
      <div className="relative grid size-10 place-items-center sm:size-11">
        {/* Pulsing halo behind the ring (on hover) */}
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-gold/20 blur-lg"
          initial={{ opacity: 0, scale: 0.7 }}
          whileHover={{ opacity: 0.55, scale: 1.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <span className="absolute inset-0 animate-spin-slow rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-100">
          <svg viewBox="0 0 48 48" className="size-full">
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="rgba(201,168,106,0.25)"
              strokeWidth="1"
              strokeDasharray="6 14"
            />
          </svg>
        </span>

        <svg viewBox="0 0 48 48" className="relative size-full" aria-hidden>
          <defs>
            <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8a6a2f" />
              <stop offset="50%" stopColor="#e9d5a3" />
              <stop offset="100%" stopColor="#c9a86a" />
            </linearGradient>
          </defs>
          {/* Outer ring */}
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="url(#logo-gold)"
            strokeWidth="1.4"
          />
          {/* Monogram "P" */}
          <path
            d="M18 35 V13"
            fill="none"
            stroke="url(#logo-gold)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M18 15 H22.5 A6.4 6.4 0 0 1 22.5 27 H18"
            fill="none"
            stroke="url(#logo-gold)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="28.6" cy="18" r="1.2" fill="#f5edda" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="font-sans text-[1.02rem] font-bold uppercase tracking-[0.24em] text-champagne transition-colors duration-500 group-hover:text-white">
          Porsche
        </span>
        <span className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.34em] text-gold/80">
          Since 1948 · Stuttgart
        </span>
      </div>
    </a>
  );
}