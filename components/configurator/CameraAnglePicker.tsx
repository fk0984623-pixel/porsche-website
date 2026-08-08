"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import { useConfigurator } from "./ConfiguratorProvider";
import { CAMERA_ANGLES } from "@/lib/configurator";
import type { CameraAngle } from "@/lib/configurator";
import { Video, ArrowUpToLine, MoveHorizontal, Move3D } from "lucide-react";

const iconMap: Record<CameraAngle, React.ReactNode> = {
  front: <Video className="h-4 w-4" />,
  rear: <Video className="h-4 w-4 rotate-180" />,
  side: <MoveHorizontal className="h-4 w-4" />,
  top: <ArrowUpToLine className="h-4 w-4" />,
  "three-quarter": <Move3D className="h-4 w-4" />,
};

export default function CameraAnglePicker() {
  const { config, updateConfig } = useConfigurator();

  return (
    <div className="space-y-3">
      <label className="block text-[0.65rem] uppercase tracking-[0.28em] text-mist">
        Camera Angle
      </label>
      <div className="grid grid-cols-5 gap-2">
        {(Object.keys(CAMERA_ANGLES) as CameraAngle[]).map((angle) => {
          const angleData = CAMERA_ANGLES[angle];
          const isSelected = config.cameraAngle === angle;

          return (
            <Magnetic key={angle} strength={0.3}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateConfig("cameraAngle", angle)}
                className={`relative flex flex-col items-center justify-center gap-1 rounded-xl border-2 p-2 transition-all duration-300 ${
                  isSelected
                    ? "border-gold bg-gold/10 shadow-[0_0_30px_rgba(201,168,106,0.3)]"
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
                title={angleData.name}
              >
                <div className="text-champagne">{iconMap[angle]}</div>
                <span className="text-[0.65rem] text-champagne">{angleData.name}</span>
                {isSelected && (
                  <motion.div
                    layoutId="cameraSelection"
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
