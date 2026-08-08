"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Gauge, Timer, Wind } from "lucide-react";
import type { ModelSpecs } from "@/lib/models";

interface PerformanceStatsProps {
  specs: ModelSpecs;
}

export default function PerformanceStats({ specs }: PerformanceStatsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      label: "Horsepower",
      value: specs.horsepower,
      suffix: " PS",
      icon: <Zap className="h-5 w-5" />,
      color: "from-gold-deep via-gold to-gold-light",
    },
    {
      label: "Torque",
      value: specs.torque,
      suffix: " Nm",
      icon: <Wind className="h-5 w-5" />,
      color: "from-champagne via-gold to-gold-deep",
    },
    {
      label: "Top Speed",
      value: specs.topSpeed,
      suffix: " km/h",
      icon: <Gauge className="h-5 w-5" />,
      color: "from-gold via-gold-light to-champagne",
    },
    {
      label: "0-100 km/h",
      value: specs.acceleration,
      suffix: "s",
      icon: <Timer className="h-5 w-5" />,
      color: "from-gold-light via-gold to-gold-deep",
      decimals: 1,
    },
  ];

  return (
    <div ref={ref} className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{
            duration: 0.8,
            delay: index * 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="group relative"
        >
          <div className="glass-strong rounded-2xl border border-white/10 p-5 sm:p-6 transition-all duration-500 hover:border-gold/40 hover:shadow-[0_0_40px_rgba(201,168,106,0.15)]">
            {/* Icon */}
            <div className="mb-3 text-gold">{stat.icon}</div>

            {/* Value with animated counter */}
            <div className="mb-2">
              <span className="display-hero text-3xl text-champagne sm:text-4xl lg:text-5xl">
                {isInView ? (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {stat.decimals ? stat.value.toFixed(stat.decimals) : stat.value}
                  </motion.span>
                ) : (
                  "0"
                )}
              </span>
              <span className="text-lg text-gold sm:text-xl">{stat.suffix}</span>
            </div>

            {/* Label */}
            <p className="text-[0.65rem] uppercase tracking-[0.28em] text-mist">
              {stat.label}
            </p>

            {/* Animated progress bar */}
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: "0%" }}
                animate={isInView ? { width: "100%" } : {}}
                transition={{ duration: 1.5, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                className={`h-full bg-gradient-to-r ${stat.color}`}
              />
            </div>

            {/* Hover glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
