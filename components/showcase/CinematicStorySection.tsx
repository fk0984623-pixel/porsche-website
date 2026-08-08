"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type CinematicStorySectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  align?: "left" | "center" | "right";
  className?: string;
};

export default function CinematicStorySection({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: CinematicStorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-150px" });

  useEffect(() => {
    if (!isInView) return;

    const ctx = gsap.context(() => {
      // Cinematic reveal timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        ".story-eyebrow",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      )
      .fromTo(
        ".story-title",
        { opacity: 0, y: 40, clipPath: "inset(100% 0 0 0)" },
        { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power4.out" },
        "-=0.4"
      )
      .fromTo(
        ".story-description",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.6"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isInView]);

  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <section
      ref={sectionRef}
      className={`relative py-24 sm:py-32 lg:py-40 ${alignClasses[align]} ${className}`}
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="story-eyebrow section-label mb-6 inline-flex items-center gap-3"
          >
            <span className="h-px w-8 bg-gold/70" />
            {eyebrow}
            <span className="h-px w-8 bg-gold/70" />
          </motion.p>
        )}

        <motion.h2
          initial={{ opacity: 0, y: 40, clipPath: "inset(100% 0 0 0)" }}
          animate={isInView ? { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="story-title display-hero mb-8 text-4xl text-champagne sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="story-description text-base leading-relaxed text-mist sm:text-lg lg:text-xl"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
