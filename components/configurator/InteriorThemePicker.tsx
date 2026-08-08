"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { INTERIOR_THEMES } from "@/lib/configurator";
import type { InteriorTheme } from "@/lib/configurator";

export default function InteriorThemePicker() {
  const { config, updateConfig } = useConfigurator();

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Interior Theme
      </label>
      <div className="grid grid-cols-2 gap-2">
        {(Object.keys(INTERIOR_THEMES) as InteriorTheme[]).map((theme) => {
          const themeData = INTERIOR_THEMES[theme];
          const isSelected = config.interiorTheme === theme;

          return (
            <Magnetic key={theme} strength={0.25}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => updateConfig("interiorTheme", theme)}
                className={`relative rounded-xl border-2 p-3 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-gold bg-gold/10 shadow-[0_0_30px_rgba(201,168,106,0.3)]"
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div
                      className="h-6 w-6 rounded-full border border-white/20"
                      style={{ backgroundColor: themeData.primary }}
                    />
                    <div
                      className="h-6 w-6 rounded-full border border-white/20"
                      style={{ backgroundColor: themeData.secondary }}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-champagne">{themeData.name}</p>
                  </div>
                </div>
                {isSelected && (
                  <motion.div
                    layoutId="interiorSelection"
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
