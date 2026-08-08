"use client";

import { motion } from "framer-motion";
import type { Model } from "@/lib/models";

type ModelFilterProps = {
  models: Model[];
  activeId: string;
  onSelect: (id: string) => void;
};

const families = ["All", "911", "718", "Taycan", "Panamera", "Cayenne", "Macan"];

export default function ModelFilter({ models, activeId, onSelect }: ModelFilterProps) {
  const availableIds = models.map((m) => m.id);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      {families.map((family) => {
        const isAvailable = family === "All" || availableIds.includes(family.toLowerCase());
        const isActive = family === "All" ? activeId === "all" : activeId === family.toLowerCase();

        if (!isAvailable) return null;

        return (
          <motion.button
            key={family}
            onClick={() => onSelect(family === "All" ? "all" : family.toLowerCase())}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.24em] transition-all duration-500 ${
              isActive
                ? "text-void bg-gradient-to-r from-gold-deep via-gold to-gold-light shadow-[0_8px_30px_rgba(201,168,106,0.35)]"
                : "text-mist border border-white/10 bg-white/[0.03] hover:border-gold/40 hover:text-champagne"
            }`}
          >
            {family}
          </motion.button>
        );
      })}
    </div>
  );
}
