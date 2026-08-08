"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { BRAKE_CALIPER_COLORS } from "@/lib/configurator";
import type { BrakeCaliper } from "@/lib/configurator";

export default function BrakeCaliperPicker() {
  const { config, updateConfig } = useConfigurator();

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Brake Caliper
      </label>
      <div className="grid grid-cols-4 gap-2">
        {(Object.keys(BRAKE_CALIPER_COLORS) as BrakeCaliper[]).map((caliper) => {
          const caliperData = BRAKE_CALIPER_COLORS[caliper];
          const isSelected = config.brakeCaliper === caliper;

          return (
            <Magnetic key={caliper} strength={0.3}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => updateConfig("brakeCaliper", caliper)}
                className="relative aspect-square rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-void"
                style={{
                  backgroundColor: caliperData.hex,
                  boxShadow: isSelected ? `0 0 15px ${caliperData.hex}80` : "none",
                  border: isSelected ? "2px solid #c9a86a" : "2px solid transparent",
                }}
                title={caliperData.name}
              >
                {isSelected && (
                  <motion.div
                    layoutId="caliperSelection"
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
        {BRAKE_CALIPER_COLORS[config.brakeCaliper].name}
      </p>
    </div>
  );
}
