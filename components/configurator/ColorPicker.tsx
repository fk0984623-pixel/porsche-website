"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { BODY_COLORS } from "@/lib/configurator";
import type { BodyColor } from "@/lib/configurator";

export default function ColorPicker() {
  const { config, updateConfig } = useConfigurator();

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Body Color
      </label>
      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {(Object.keys(BODY_COLORS) as BodyColor[]).map((color) => {
          const colorData = BODY_COLORS[color];
          const isSelected = config.bodyColor === color;

          return (
            <Magnetic key={color} strength={0.3}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateConfig("bodyColor", color)}
                className="relative aspect-square rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-void"
                style={{
                  backgroundColor: colorData.hex,
                  boxShadow: isSelected
                    ? `0 0 20px ${colorData.hex}80, 0 0 40px ${colorData.hex}40`
                    : "none",
                  border: isSelected ? "3px solid #c9a86a" : "3px solid transparent",
                }}
                title={colorData.name}
              >
                {isSelected && (
                  <motion.div
                    layoutId="colorSelection"
                    className="absolute inset-0 rounded-full"
                    style={{
                      boxShadow: `0 0 0 2px #c9a86a, 0 0 20px ${colorData.hex}80`,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {colorData.metallic && (
                  <div
                    className="absolute inset-1 rounded-full opacity-30"
                    style={{
                      background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)",
                    }}
                  />
                )}
              </motion.button>
            </Magnetic>
          );
        })}
      </div>
      <p className="mt-2 text-center text-[0.7rem] text-champagne">
        {BODY_COLORS[config.bodyColor].name}
      </p>
    </div>
  );
}
