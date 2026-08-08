"use client";

import { motion } from "framer-motion";
import type { ModelSpecs } from "@/lib/models";
import SpecCounter from "@/components/ui/SpecCounter";
import { cn } from "@/lib/utils";

type SpecRowProps = {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
};

function SpecRow({ label, value, suffix = "", decimals = 0 }: SpecRowProps) {
  return (
    <div className="flex items-baseline justify-between border-b border-white/5 py-4 last:border-0">
      <span className="text-xs uppercase tracking-[0.28em] text-mist">{label}</span>
      <span className="font-mono text-lg text-champagne sm:text-xl">
        <SpecCounter value={value} decimals={decimals} suffix={suffix} />
      </span>
    </div>
  );
}

type SpecsPanelProps = {
  specs: ModelSpecs;
  engine: string;
  accent: string;
  className?: string;
};

/**
 * Luxury specs sheet. Uses animated counters for numeric values. Designed
 * to sit beside an image or open inside a gallery modal.
 */
export default function SpecsPanel({ specs, engine, accent, className }: SpecsPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={cn("glass-strong rounded-2xl p-6 sm:p-8", className)}
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="h-px w-8 bg-gold/70" />
        <span className="section-label">Performance</span>
      </div>

      <SpecRow label="Power" value={specs.horsepower} suffix=" PS" />
      <SpecRow label="Torque" value={specs.torque} suffix=" Nm" />
      <SpecRow label="0–100 km/h" value={specs.acceleration} suffix=" s" decimals={1} />
      <SpecRow label="Top Speed" value={specs.topSpeed} suffix=" km/h" />
      <div className="mt-4 flex items-baseline justify-between border-b border-white/5 py-4">
        <span className="text-xs uppercase tracking-[0.28em] text-mist">Engine</span>
        <span className="max-w-[60%] text-right text-sm text-champagne">{engine}</span>
      </div>

      {/* Accent bar */}
      <div className="mt-6 h-px w-full" style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
    </motion.div>
  );
}
