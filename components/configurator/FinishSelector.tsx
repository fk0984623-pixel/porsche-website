"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { EXTERIOR_FINISHES } from "@/lib/configurator";
import type { ExteriorFinish } from "@/lib/configurator";

export default function FinishSelector() {
  const { config, updateConfig } = useConfigurator();

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Exterior Finish
      </label>
      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(EXTERIOR_FINISHES) as ExteriorFinish[]).map((finish) => {
          const finishData = EXTERIOR_FINISHES[finish];
          const isSelected = config.exteriorFinish === finish;

          return (
            <Magnetic key={finish} strength={0.25}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateConfig("exteriorFinish", finish)}
                className={`relative rounded-xl border-2 p-3 text-center transition-all duration-300 ${
                  isSelected
                    ? "border-gold bg-gold/10 shadow-[0_0_30px_rgba(201,168,106,0.3)]"
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
              >
                <div className="space-y-1">
                  <div
                    className="mx-auto h-8 w-8 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, rgba(255,255,255,${finish === "gloss" ? 0.4 : finish === "satin" ? 0.2 : 0.05}) 0%, transparent 50%, rgba(0,0,0,${finish === "matte" ? 0.3 : 0.1}) 100%)`,
                      boxShadow: finish === "gloss" ? "inset 0 0 10px rgba(255,255,255,0.3)" : "none",
                    }}
                  />
                  <p className="text-[0.7rem] font-semibold text-champagne">{finishData.name}</p>
                </div>
                {isSelected && (
                  <motion.div
                    layoutId="finishSelection"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      boxShadow: "inset 0 0 0 1px #c9a86a",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            </Magnetic>
          );
        })}
      </div>
    </div>
  );
}
