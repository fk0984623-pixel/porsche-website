"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { RotateCcw, Settings2 } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import GlassCard from "@/components/ui/GlassCard";
import ColorPicker from "./ColorPicker";
import WheelSelector from "./WheelSelector";
import BrakeCaliperPicker from "./BrakeCaliperPicker";
import InteriorThemePicker from "./InteriorThemePicker";
import AmbientLightingPicker from "./AmbientLightingPicker";
import FinishSelector from "./FinishSelector";
import CameraAnglePicker from "./CameraAnglePicker";
import EnvironmentPicker from "./EnvironmentPicker";
import ExperiencePanel from "./ExperiencePanel";
import { useConfigurator } from "./ConfiguratorProvider";

type TabType = "exterior" | "interior" | "camera" | "environment" | "experience";

export default function ConfiguratorPanel() {
  const { resetConfig } = useConfigurator();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("exterior");

  const tabs: { id: TabType; label: string }[] = [
    { id: "exterior", label: "Exterior" },
    { id: "interior", label: "Interior" },
    { id: "camera", label: "Camera" },
    { id: "environment", label: "Environment" },
    { id: "experience", label: "Experience" },
  ];

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="absolute top-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold/40 bg-void/80 backdrop-blur-xl shadow-[0_0_30px_rgba(201,168,106,0.3)] transition-all duration-300 hover:border-gold hover:shadow-[0_0_50px_rgba(201,168,106,0.5)]"
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <Settings2 className="h-6 w-6 text-champagne" />
        </motion.div>
      </motion.button>

      {/* Configurator Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="configurator-panel"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="absolute top-16 right-2 z-40 h-[calc(100vh-5rem)] w-[calc(100vw-1rem)] sm:right-4 sm:top-20 sm:h-[calc(100vh-6rem)] sm:w-80 lg:w-96"
          >
            <GlassCard variant="strong" className="flex h-full flex-col overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <div>
                  <h3 className="font-display text-lg text-champagne">Configurator</h3>
                  <p className="text-[0.65rem] text-mist">Customize Your 911</p>
                </div>
                <Magnetic strength={0.3}>
                  <button
                    onClick={resetConfig}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-champagne transition-all duration-300 hover:border-gold hover:bg-gold/10"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </Magnetic>
              </div>

              {/* Tabs */}
              <div className="grid grid-cols-5 border-b border-white/10">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative py-3 text-center transition-all duration-300 ${
                      activeTab === tab.id ? "text-champagne" : "text-mist hover:text-champagne/80"
                    }`}
                  >
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-gold"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="text-[0.55rem] uppercase tracking-wider truncate px-0.5">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === "exterior" && (
                      <div className="space-y-6">
                        <ColorPicker />
                        <div className="hairline" />
                        <WheelSelector />
                        <div className="hairline" />
                        <BrakeCaliperPicker />
                        <div className="hairline" />
                        <FinishSelector />
                      </div>
                    )}
                    {activeTab === "interior" && (
                      <div className="space-y-6">
                        <InteriorThemePicker />
                        <div className="hairline" />
                        <AmbientLightingPicker />
                      </div>
                    )}
                    {activeTab === "camera" && <CameraAnglePicker />}
                    {activeTab === "environment" && <EnvironmentPicker />}
                    {activeTab === "experience" && <ExperiencePanel />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
