"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/layout/LoadingScreen";
import Hero from "@/components/hero/Hero";
import GalleryModal from "@/components/showcase/GalleryModal";
import PerformanceSection from "@/components/showcase/PerformanceSection";
import CinematicStorySection from "@/components/showcase/CinematicStorySection";
import LuxuryVideoExperience from "@/components/sections/LuxuryVideoExperience";
import PremiumGallery from "@/components/sections/PremiumGallery";
import HeritageStory from "@/components/sections/HeritageStory";
import ShowroomSection from "@/components/showroom/ShowroomSection";
import VehicleShowcase from "@/components/showcase/VehicleShowcase";
import type { Model } from "@/lib/models";

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [activeModel, setActiveModel] = useState<Model | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<Model>).detail;
      if (detail) setActiveModel(detail);
    };
    window.addEventListener("lux:gallery", handler as EventListener);
    return () => window.removeEventListener("lux:gallery", handler as EventListener);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loading-screen" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Navbar />

      <main role="main">
        <Hero ready={!loading} />

        <section className="relative h-[60svh] w-full bg-void sm:h-[80svh]">
          <ShowroomSection />
        </section>

        <CinematicStorySection
          eyebrow="The Legend"
          title="Sixty Years of Obsession"
          description="From the 901 to the modern 992, every generation has pushed boundaries. Carbon fiber, aluminum, and an unwavering commitment to the perfect driving experience. This is more than a car. This is a legacy."
          align="center"
          className="bg-gradient-to-b from-void via-onyx/30 to-void"
        />

        <PerformanceSection />

        <VehicleShowcase />

        <LuxuryVideoExperience />
        <HeritageStory />
        <PremiumGallery />
      </main>

      <Footer />

      <GalleryModal model={activeModel} onClose={() => setActiveModel(null)} />
    </>
  );
}
