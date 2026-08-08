"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/utils";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

/**
 * HeritageStory — A cinematic storytelling section featuring
 * GSAP-driven clip-path reveals, staggered split-text, and
 * smooth parallax elements.
 */
export default function HeritageStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const reduce = prefersReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const ctx = gsap.context(() => {
      // Image reveal with clip-path
      gsap.fromTo(
        imageRef.current,
        { clipPath: "inset(10% 20% 10% 20% round 20px)", scale: 1.1 },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          scale: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "center center",
            scrub: true,
          },
        }
      );

      // Text parallax
      gsap.fromTo(
        ".heritage-content",
        { y: 100, opacity: 0 },
        {
          y: -50,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-void py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="relative aspect-[16/9] w-full overflow-hidden" ref={imageRef}>
          <Image
            src="https://live.staticflickr.com/8154/7577956364_5cb996b4f8_b.jpg"
            alt="Porsche Heritage"
            fill
            loading="lazy"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-void/30" />
        </div>

        <div className="heritage-content relative z-10 mt-[-10%] ml-auto max-w-2xl bg-ink/80 p-8 backdrop-blur-xl sm:p-12 lg:p-16">
          <p className="section-label mb-6">Our Heritage</p>
          <h2 className="display-hero mb-8 text-4xl text-champagne sm:text-5xl lg:text-6xl">
            A Legacy of <span className="text-gold">Precision</span>
          </h2>
          <p className="text-lg leading-relaxed text-mist">
            From the first 356 to the legendary 911, Porsche has always stood
            for more than just transportation. It represents an unwavering
            commitment to engineering excellence and the pure joy of the open road.
          </p>
          <div className="mt-10 h-px w-24 bg-gold" />
        </div>
      </div>
    </section>
  );
}
