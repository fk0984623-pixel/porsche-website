"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { ENVIRONMENT_MODES } from "@/lib/configurator";
import type { EnvironmentMode } from "@/lib/configurator";
import { Sun, Moon, Sunset, Building2 } from "lucide-react";

const iconMap: Record<EnvironmentMode, React.ReactNode> = {
  studio: <Building2 className="h-4 w-4" />,
  day: <Sun className="h-4 w-4" />,
  night: <Moon className="h-4 w-4" />,
  sunset: <Sunset className="h-4 w-4" />,
};

export default function EnvironmentPicker() {
  const { config, updateConfig } = useConfigurator();

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Environment
      </label>
      <div className="grid grid-cols-4 gap-2">
        {(Object.keys(ENVIRONMENT_MODES) as EnvironmentMode[]).map((mode) => {
          const modeData = ENVIRONMENT_MODES[mode];
          const isSelected = config.environmentMode === mode;

          return (
            <Magnetic key={mode} strength={0.25}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateConfig("environmentMode", mode)}
                className={`relative flex flex-col items-center justify-center gap-1 rounded-xl border-2 p-3 transition-all duration-300 ${
                  isSelected
                    ? "border-gold bg-gold/10 shadow-[0_0_30px_rgba(201,168,106,0.3)]"
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
              >
                <div className="text-champagne">{iconMap[mode]}</div>
                <span className="text-[0.65rem] text-champagne">{modeData.name}</span>
                {isSelected && (
                  <motion.div
                    layoutId="environmentSelection"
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
