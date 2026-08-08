"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { CloudRain, Sun } from "lucide-react";

export default function RainControl() {
  const { config, updateConfig } = useConfigurator();

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Cinematic Rain
      </label>
      <Magnetic strength={0.4}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => updateConfig("rainEnabled", !config.rainEnabled)}
          className={`relative w-full rounded-xl border-2 p-4 transition-all duration-500 ${
            config.rainEnabled
              ? "border-gold bg-gold/10 shadow-[0_0_40px_rgba(201,168,106,0.4)]"
              : "border-white/10 bg-white/5 hover:border-white/20"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {config.rainEnabled ? (
                <CloudRain className="h-6 w-6 text-gold" />
              ) : (
                <Sun className="h-6 w-6 text-mist" />
              )}
              <div className="text-left">
                <p className="text-sm font-semibold text-champagne">
                  {config.rainEnabled ? "Rain Active" : "Rain Mode"}
                </p>
                <p className="text-[0.65rem] text-mist">
                  {config.rainEnabled ? "Wet reflections enabled" : "Tap for cinematic rain"}
                </p>
              </div>
            </div>
            {config.rainEnabled && (
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="flex gap-0.5"
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, 8, 0] }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.1,
                      ease: "easeInOut",
                    }}
                    className="h-2 w-0.5 rounded-full bg-gold"
                  />
                ))}
              </motion.div>
            )}
          </div>
          {config.rainEnabled && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-3"
            >
              <div className="flex items-center gap-2">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    animate={{ width: ["60%", "80%", "60%"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="h-full bg-gradient-to-r from-blue-500/50 via-gold to-blue-500/50"
                  />
                </div>
                <span className="text-[0.6rem] text-gold">INTENSE</span>
              </div>
            </motion.div>
          )}
        </motion.button>
      </Magnetic>
    </div>
  );
}
