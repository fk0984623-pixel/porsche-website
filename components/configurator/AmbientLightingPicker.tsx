"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { AMBIENT_LIGHTING_COLORS } from "@/lib/configurator";
import type { AmbientLighting } from "@/lib/configurator";

export default function AmbientLightingPicker() {
  const { config, updateConfig } = useConfigurator();

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Ambient Interior Lighting
      </label>
      <div className="grid grid-cols-6 gap-2">
        {(Object.keys(AMBIENT_LIGHTING_COLORS) as AmbientLighting[]).map((lighting) => {
          const lightingData = AMBIENT_LIGHTING_COLORS[lighting];
          const isSelected = config.ambientLighting === lighting;

          return (
            <Magnetic key={lighting} strength={0.3}>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => updateConfig("ambientLighting", lighting)}
                className="relative aspect-square rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-void"
                style={{
                  backgroundColor: lightingData.hex,
                  boxShadow: isSelected
                    ? `0 0 20px ${lightingData.hex}80, 0 0 40px ${lightingData.hex}40`
                    : "none",
                  border: isSelected ? "2px solid #c9a86a" : "2px solid transparent",
                }}
                title={lightingData.name}
              >
                {isSelected && (
                  <motion.div
                    layoutId="lightingSelection"
                    className="absolute inset-0 rounded-lg"
                    style={{
                      boxShadow: "0 0 0 2px #c9a86a",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            </Magnetic>
          );
        })}
      </div>
      <p className="mt-2 text-center text-[0.7rem] text-champagne">
        {AMBIENT_LIGHTING_COLORS[config.ambientLighting].name}
      </p>
    </div>
  );
}
