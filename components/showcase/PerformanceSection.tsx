"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import PerformanceStats from "./PerformanceStats";
import { models } from "@/lib/models";
import type { Model } from "@/lib/models";

export default function PerformanceSection() {
  const model: Model = models[0]; // 911

  return (
    <section id="performance" className="relative bg-void py-24 sm:py-32 lg:py-36">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-void via-onyx/50 to-void" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label="Performance"
          title="Engineered to Thrill"
          description="Every component, meticulously crafted. Every detail, purposeful. This is what happens when passion meets precision."
          align="center"
          className="mb-16 sm:mb-20"
        />

        <PerformanceStats specs={model.specs} />

        {/* Premium quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mt-20 text-center"
        >
          <p className="font-display text-2xl italic text-champagne sm:text-3xl lg:text-4xl">
            {"There is no substitute."}
          </p>
          <p className="mt-4 text-sm text-mist">— Ferfried Porsche</p>
        </motion.div>
      </div>
    </section>
  );
}