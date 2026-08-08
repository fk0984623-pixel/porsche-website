"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VehicleCard from "@/components/showcase/VehicleCard";
import ModelFilter from "@/components/showcase/ModelFilter";
import VideoModal from "@/components/showcase/VideoModal";
import SectionHeading from "@/components/ui/SectionHeading";
import { models, type Model } from "@/lib/models";
import { prefersReducedMotion } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type VehicleShowcaseProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

export default function VehicleShowcase({
  eyebrow = "The Lineup",
  title = "Precision. Performance. Presence.",
  description = "Every Porsche is an expression of our relentless pursuit of the perfect drive. Explore the range and find the one that speaks to you.",
}: VehicleShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [videoModel, setVideoModel] = useState<Model | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-120px" });

  const filteredModels = activeFilter === "all"
    ? models
    : models.filter((m) => m.id === activeFilter);

  useEffect(() => {
    const reduceMotion = prefersReducedMotion();
    if (!isInView || reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".showcase-filter",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );

      gsap.fromTo(
        ".showcase-card",
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isInView, activeFilter]);

  return (
    <section
      ref={sectionRef}
      id="models"
      className="relative bg-void py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label={eyebrow}
          title={title}
          description={description}
          align="center"
          className="mb-12 sm:mb-16"
        />

        <div className="showcase-filter mb-12 sm:mb-16">
          <ModelFilter
            models={models}
            activeId={activeFilter}
            onSelect={setActiveFilter}
          />
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredModels.map((model, i) => (
            <motion.div
              key={model.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="showcase-card"
            >
              <VehicleCard
                model={model}
                index={i}
                onOpenGallery={(m) => {
                  window.dispatchEvent(new CustomEvent("lux:gallery", { detail: m }));
                }}
                onWatchFilm={setVideoModel}
              />
            </motion.div>
          ))}
        </motion.div>

        {filteredModels.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center text-mist"
          >
            No models found in this category.
          </motion.p>
        )}
      </div>

      <VideoModal model={videoModel} onClose={() => setVideoModel(null)} />
    </section>
  );
}
