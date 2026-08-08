"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp, staggerContainer } from "@/lib/animations";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
};

/**
 * Consistent luxury section heading (eyebrow label + display title).
 */
export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer(0.14)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <motion.span
        variants={fadeUp()}
        className="section-label inline-flex items-center gap-3"
      >
        <span className="h-px w-8 bg-gold/70" />
        {label}
        {align === "center" && <span className="h-px w-8 bg-gold/70" />}
      </motion.span>

      <motion.h2
        variants={fadeUp()}
        id={id}
        className="display-hero text-4xl text-champagne sm:text-5xl lg:text-6xl"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUp()}
          className={cn(
            "max-w-xl text-base leading-relaxed text-mist",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}