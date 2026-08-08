"use client";

import ParticleField from "@/components/hero/ParticleField";

/**
 * Layered cinematic background for the hero: deep base gradient,
 * sweeping aurora rays, floating gold orbs, ambient particles and a
 * vignette for depth.
 */
export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* Deep base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, #0c0c10 0%, #070709 45%, #050507 100%)",
        }}
      />

      {/* Sweeping aurora rays */}
      <div className="aurora-rays absolute inset-0 opacity-70" />

      {/* Moving cinematic light beams */}
      <div className="light-beam" style={{ left: "-20%" }} />
      <div
        className="light-beam"
        style={{ left: "-40%", animationDelay: "-5.5s", opacity: 0.6, transform: "rotate(-18deg)" }}
      />

      {/* Floating gold orbs */}
      <div className="animate-float-slow absolute -left-32 top-10 size-[26rem] rounded-full bg-gold/[0.07] blur-[120px]" />
      <div
        className="animate-float-slow absolute -right-40 bottom-0 size-[30rem] rounded-full bg-gold-deep/[0.12] blur-[140px]"
        style={{ animationDelay: "-3s" }}
      />
      <div className="absolute left-1/2 top-1/3 size-[22rem] -translate-x-1/2 rounded-full bg-champagne/[0.05] blur-[120px]" />

      {/* Ambient particles */}
      <ParticleField className="absolute inset-0 h-full w-full" />

      {/* Golden horizon line */}
      <div className="absolute inset-x-0 bottom-24 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Vignette for cinematic depth */}
      <div className="vignette absolute inset-0" />
    </div>
  );
}