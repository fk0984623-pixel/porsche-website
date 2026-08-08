"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroBackground from "@/components/hero/HeroBackground";
import ScrollIndicator from "@/components/hero/ScrollIndicator";
import Porsche911 from "@/components/hero/Porsche911";
import Button from "@/components/ui/Button";
import { scrollToTarget } from "@/lib/lenis";
import { prefersReducedMotion } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type HeroProps = {
  /** Becomes true once the loading screen has finished. */
  ready: boolean;
};

/**
 * Fullscreen cinematic hero. A studio-lit 911 sits at the centre with a soft
 * floor reflection under sweeping light beams, floating particles and mouse-
 * based parallax. A GSAP timeline choreographs a split-text / blur / scale
 * entrance, and ScrollTrigger adds depth on scroll.
 */
export default function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Build entrance, mouse parallax and scroll parallax (once).
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduce) return; // reduced motion: leave everything visible & static

      // Hidden initial states (prevent flash behind the loader)
      gsap.set([".hero-eyebrow", ".hero-subtitle", ".hero-cta > *"], {
        autoAlpha: 0,
        y: 26,
      });
      gsap.set(".hero-line", { yPercent: 120 });
      gsap.set(".hero-car", {
        autoAlpha: 0,
        y: 90,
        scale: 1.07,
        filter: "blur(14px)",
        transformPerspective: 900,
      });
      gsap.set(".hero-scroll", { autoAlpha: 0, y: 14 });

      // Cinematic entrance timeline
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
      tl.to(".hero-eyebrow", { autoAlpha: 1, y: 0, duration: 0.9 })
        .to(".hero-line", { yPercent: 0, duration: 1.25, stagger: 0.14 }, "-=0.15")
        .to(".hero-subtitle", { autoAlpha: 1, y: 0, duration: 1 }, "-=0.6")
        .to(".hero-cta > *", { autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.12 }, "-=0.5")
        .to(
          ".hero-car",
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.8,
            ease: "power3.out",
          },
          "-=1.05"
        )
        .to(".hero-scroll", { autoAlpha: 1, y: 0, duration: 0.9 }, "-=0.5");
      tlRef.current = tl;

      // Mouse-based parallax on the car (camera-style response)
      const carX = gsap.quickTo(".hero-car", "x", { duration: 0.9, ease: "power3.out" });
      const carY = gsap.quickTo(".hero-car", "y", { duration: 0.9, ease: "power3.out" });
      const carRotY = gsap.quickTo(".hero-car", "rotationY", { duration: 1, ease: "power3.out" });
      const carRotX = gsap.quickTo(".hero-car", "rotationX", { duration: 1, ease: "power3.out" });

      const onMove = (e: MouseEvent) => {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (!rect) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        carX(nx * 26);
        carY(ny * 12);
        carRotY(nx * 4.5);
        carRotX(ny * -3.5);
      };
      window.addEventListener("mousemove", onMove);

      // Depth on scroll via ScrollTrigger (synced with Lenis)
      gsap.to("[data-hero-bg]", {
        yPercent: 10,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-hero-content]", {
        yPercent: -12,
        autoAlpha: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-hero-car-scroll]", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      return () => window.removeEventListener("mousemove", onMove);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Play the entrance once the loader finishes.
  useEffect(() => {
    if (ready) tlRef.current?.play();
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-void"
    >
      {/* Cinematic layered background (parallax) */}
      <div data-hero-bg className="absolute inset-0">
        <HeroBackground />
      </div>
      <div className="grain absolute inset-0" aria-hidden />

      {/* ── Content ─────────────────────────────────────────────────── */}
      <div
        data-hero-content
        className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pt-28 text-center sm:pt-32"
      >
        <p className="hero-eyebrow section-label inline-flex items-center gap-3">
          <span className="h-px w-8 bg-gold/70" />
          Porsche · Stuttgart · Est. 1948
          <span className="h-px w-8 bg-gold/70" />
        </p>

        {/* Massive luxury headline with split-line reveal */}
        <h1 className="display-hero mt-6 leading-none">
          <span className="hero-line-mask">
            <span
              className="hero-line block text-champagne"
              style={{ fontSize: "clamp(3rem, 10vw, 7.5rem)" }}
            >
              The Dream.
            </span>
          </span>
          <span className="hero-line-mask">
            <span
              className="hero-line text-gradient-gold block"
              style={{ fontSize: "clamp(3rem, 10vw, 7.5rem)" }}
            >
              Realised.
            </span>
          </span>
        </h1>

        <p className="hero-subtitle mt-7 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
          A 911, sculpted from light and obsession. Sixty years of relentless
          refinement — distilled into one unforgettable silhouette.
        </p>

        {/* Luxury glass CTA buttons */}
        <div className="hero-cta mt-10 flex flex-wrap items-center justify-center gap-5">
          <Button size="lg" onClick={() => scrollToTarget("#top")}>
            Explore the 911
          </Button>
          <Button size="lg" variant="outline" onClick={() => scrollToTarget("#top")}>
            Configure yours
          </Button>
        </div>
      </div>

      {/* ── Studio-lit 911 centrepiece with floor reflection ─────────── */}
      <div data-hero-car-scroll className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        {/* Spot cone behind the car */}
        <div className="spotlight-cone absolute inset-x-[-12%] -top-24 bottom-10" />

        <div className="hero-car relative mx-auto w-[92%] max-w-[980px]">
          <Porsche911 className="w-full" />

          {/* Soft floor reflection (mirrored + masked) */}
          <div
            className="absolute inset-x-0 top-full"
            style={{
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.75), transparent 85%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.75), transparent 85%)",
            }}
          >
            <Porsche911 flip className="w-full opacity-25 blur-[1px]" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-6 left-1/2 z-30 -translate-x-1/2">
        <ScrollIndicator />
      </div>
    </section>
  );
}
