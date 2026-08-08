"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { Power, Zap } from "lucide-react";
import { gsap } from "gsap";

export default function EngineStartControl() {
  const { config, updateConfig } = useConfigurator();

  const handleEngineToggle = () => {
    if (!config.engineRunning) {
      // Starting engine - cinematic sequence
      updateConfig("engineRunning", true);
      
      // Add subtle UI vibration effect
      gsap.to("body", {
        x: "+=2",
        y: "+=1",
        duration: 0.05,
        repeat: 5,
        yoyo: true,
        ease: "power1.inOut",
      });
    } else {
      updateConfig("engineRunning", false);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Engine Experience
      </label>
      <Magnetic strength={0.4}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleEngineToggle}
          className={`relative w-full rounded-xl border-2 p-4 transition-all duration-500 ${
            config.engineRunning
              ? "border-gold bg-gold/10 shadow-[0_0_40px_rgba(201,168,106,0.4)]"
              : "border-white/10 bg-white/5 hover:border-white/20"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {config.engineRunning ? (
                <Zap className="h-6 w-6 text-gold" />
              ) : (
                <Power className="h-6 w-6 text-mist" />
              )}
              <div className="text-left">
                <p className="text-sm font-semibold text-champagne">
                  {config.engineRunning ? "Engine Running" : "Start Engine"}
                </p>
                <p className="text-[0.65rem] text-mist">
                  {config.engineRunning ? "3.0L Twin-Turbo Flat-6" : "Tap to experience"}
                </p>
              </div>
            </div>
            {config.engineRunning && (
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="text-gold"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
                  <path d="M12 6v6l4 2" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </motion.div>
            )}
          </div>
          {config.engineRunning && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.5 }}
              className="mt-3 space-y-2"
            >
              <div className="flex items-center justify-between text-[0.65rem]">
                <span className="text-mist">RPM</span>
                <span className="text-champagne font-mono">850</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  animate={{
                    width: ["30%", "35%", "30%"],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="h-full bg-gradient-to-r from-gold-deep via-gold to-gold-light"
                />
              </div>
              <div className="flex items-center justify-between text-[0.65rem]">
                <span className="text-mist">Status</span>
                <span className="text-green-400">● Idle</span>
              </div>
            </motion.div>
          )}
        </motion.button>
      </Magnetic>
    </div>
  );
}
