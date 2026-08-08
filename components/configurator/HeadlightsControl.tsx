"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { Lamp, Lightbulb } from "lucide-react";

export default function HeadlightsControl() {
  const { config, updateConfig } = useConfigurator();

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Headlights
      </label>
      <Magnetic strength={0.4}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => updateConfig("headlightsOn", !config.headlightsOn)}
          className={`relative w-full rounded-xl border-2 p-4 transition-all duration-500 ${
            config.headlightsOn
              ? "border-gold bg-gold/10 shadow-[0_0_40px_rgba(201,168,106,0.4)]"
              : "border-white/10 bg-white/5 hover:border-white/20"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {config.headlightsOn ? (
                <Lamp className="h-6 w-6 text-gold" />
              ) : (
                <Lightbulb className="h-6 w-6 text-mist" />
              )}
              <div className="text-left">
                <p className="text-sm font-semibold text-champagne">
                  {config.headlightsOn ? "Headlights ON" : "Headlights OFF"}
                </p>
                <p className="text-[0.65rem] text-mist">
                  {config.headlightsOn ? "LED matrix active" : "Tap to activate"}
                </p>
              </div>
            </div>
            <motion.div
              animate={{
                scale: config.headlightsOn ? [1, 1.2, 1] : 1,
                opacity: config.headlightsOn ? [0.5, 1, 0.5] : 0.3,
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex gap-1"
            >
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-2 w-2 rounded-full bg-gold"
                  style={{
                    opacity: config.headlightsOn ? 0.8 : 0.2,
                    boxShadow: config.headlightsOn ? "0 0 10px #c9a86a" : "none",
                  }}
                />
              ))}
            </motion.div>
          </div>
          {config.headlightsOn && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-3 flex items-center gap-2"
            >
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-gold-deep via-gold to-gold-light"
                />
              </div>
              <span className="text-[0.6rem] text-gold">ACTIVE</span>
            </motion.div>
          )}
        </motion.button>
      </Magnetic>
    </div>
  );
}
