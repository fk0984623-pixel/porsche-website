"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import HeadlightsControl from "./HeadlightsControl";
import EngineStartControl from "./EngineStartControl";
import RainControl from "./RainControl";

type ExperienceTab = "headlights" | "engine" | "rain";

export default function ExperiencePanel() {
  const [activeTab, setActiveTab] = useState<ExperienceTab>("headlights");

  const tabs: { id: ExperienceTab; label: string }[] = [
    { id: "headlights", label: "Headlights" },
    { id: "engine", label: "Engine" },
    { id: "rain", label: "Rain" },
  ];

  return (
    <div className="space-y-4">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Experience Modes
      </label>
      
      {/* Tab Selector */}
      <div className="grid grid-cols-3 gap-2">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg border-2 py-2 text-center transition-all duration-300 ${
              activeTab === tab.id
                ? "border-gold bg-gold/10 text-champagne"
                : "border-white/10 bg-white/5 text-mist hover:border-white/20"
            }`}
          >
            <span className="text-[0.65rem] font-semibold">{tab.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <GlassCard variant="strong" className="p-4">
            {activeTab === "headlights" && <HeadlightsControl />}
            {activeTab === "engine" && <EngineStartControl />}
            {activeTab === "rain" && <RainControl />}
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
