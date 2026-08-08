"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import type { Model } from "@/lib/models";
import { showToast } from "@/lib/toast";
import { Play } from "lucide-react";
import { prefersReducedMotion } from "@/lib/utils";

type VehicleCardProps = {
  model: Model;
  index: number;
  onOpenGallery: (model: Model) => void;
  onWatchFilm: (model: Model) => void;
};

export default function VehicleCard({ model, index, onOpenGallery, onWatchFilm }: VehicleCardProps) {
  const [hovered, setHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = prefersReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), { stiffness: 200, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || reduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, x)));
    mouseY.set(Math.max(0, Math.min(1, y)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative"
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        style={reduceMotion ? {} : { rotateX, rotateY }}
        className="relative h-full transition-transform duration-100 ease-out"
      >
        <GlassCard hoverable className="flex h-full flex-col overflow-hidden border border-white/5 bg-ink/60 backdrop-blur-xl">
          {/* Image container */}
          <div className="relative aspect-[16/10] overflow-hidden">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gradient-to-br from-ink/80 to-ink/40 animate-pulse" />
            )}
            <Image
              src={model.image}
              alt={`${model.fullName} — ${model.label}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              className={`object-cover transition-all duration-[1.4s] ease-out ${
                hovered ? "scale-110" : "scale-100"
              } ${imageLoaded ? "opacity-100 blur-0" : "opacity-0 blur-sm"}`}
            />

            {/* Gradient overlay */}
            <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-ink via-ink/50 to-transparent" />

            {/* Accent glow on hover */}
            <div
              className="absolute -bottom-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-[100px] transition-all duration-700"
              style={{
                background: model.accent,
                opacity: hovered ? 0.35 : 0,
              }}
              aria-hidden
            />

            {/* Film button overlay */}
            {model.video && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
                transition={{ duration: 0.3 }}
                onClick={() => onWatchFilm(model)}
                aria-label={`Watch ${model.fullName} cinematic film`}
                className="absolute top-4 right-4 z-20 flex size-12 items-center justify-center rounded-full border border-white/20 bg-black/40 text-champagne backdrop-blur-md transition-all duration-300 hover:border-gold/60 hover:text-gold hover:bg-black/60"
              >
                <Play size={18} fill="currentColor" />
              </motion.button>
            )}
          </div>

          {/* Content */}
          <div className="relative flex flex-1 flex-col px-6 pb-7 pt-5 sm:px-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="section-label mb-2">{model.label}</p>
                <h3 className="font-display text-3xl text-champagne sm:text-4xl">
                  {model.name}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-mist">{model.tagline}</p>
              </div>
              <span className="shrink-0 font-mono text-xs uppercase tracking-[0.28em] text-gold/80">
                From €{model.price.toLocaleString()}
              </span>
            </div>

            {/* Specs row */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/5 pt-5 sm:grid-cols-4">
              {[
                { label: "Power", value: `${model.specs.horsepower} PS` },
                { label: "0-100", value: `${model.specs.acceleration}s` },
                { label: "Top Speed", value: `${model.specs.topSpeed} km/h` },
                { label: "Torque", value: `${model.specs.torque} Nm` },
              ].map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-mist">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-display text-lg text-champagne sm:text-xl">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button size="md" onClick={() => showToast(`Configurator for ${model.fullName} — coming soon`)}>
                Configure
              </Button>
              <Button
                size="md"
                variant="outline"
                onClick={() => onOpenGallery(model)}
                magnetic={false}
              >
                View Gallery
              </Button>
              {model.video && (
                <Button
                  size="md"
                  variant="ghost"
                  onClick={() => onWatchFilm(model)}
                  magnetic={false}
                  className="gap-2"
                >
                  <Play size={14} fill="currentColor" />
                  Watch Film
                </Button>
              )}
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
