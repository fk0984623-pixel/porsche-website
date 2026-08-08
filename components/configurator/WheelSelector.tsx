"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { WHEEL_STYLES } from "@/lib/configurator";
import type { WheelStyle } from "@/lib/configurator";

export default function WheelSelector() {
  const { config, updateConfig } = useConfigurator();

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Wheel Style
      </label>
      <div className="grid grid-cols-2 gap-2">
        {(Object.keys(WHEEL_STYLES) as WheelStyle[]).map((style) => {
          const styleData = WHEEL_STYLES[style];
          const isSelected = config.wheelStyle === style;

          return (
            <Magnetic key={style} strength={0.25}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => updateConfig("wheelStyle", style)}
                className={`relative rounded-xl border-2 p-3 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-gold bg-gold/10 shadow-[0_0_30px_rgba(201,168,106,0.3)]"
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-champagne">{styleData.name}</p>
                  <p className="text-[0.65rem] text-mist/80">{styleData.description}</p>
                </div>
                {isSelected && (
                  <motion.div
                    layoutId="wheelSelection"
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
