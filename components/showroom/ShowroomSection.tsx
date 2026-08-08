"use client";

import { useRef, useEffect, lazy, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ConfiguratorProvider } from "@/components/configurator/ConfiguratorProvider";
import ConfiguratorPanel from "@/components/configurator/ConfiguratorPanel";
import { prefersReducedMotion } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const ShowroomScene = lazy(() => import("@/components/showroom/ShowroomScene"));

/**
 * ShowroomSection — full-screen 3D automotive experience with a floating
 * premium glass info panel. Includes cinematic entrance via GSAP + ScrollTrigger.
 */
export default function ShowroomSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isReduced = prefersReducedMotion();

  useEffect(() => {
    if (isReduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".showroom-panel",
        { opacity: 0, y: 60, filter: "blur(12px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.4 }
      ).fromTo(
        ".showroom-heading",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.9"
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [isReduced]);

  return (
    <ConfiguratorProvider>
      <section
        ref={sectionRef}
        id="experience"
        className="relative flex h-full w-full bg-void"
      >
        {/* 3D Canvas — fixed full-screen */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={null}>
            <ShowroomScene />
          </Suspense>
        </div>
        <ConfiguratorPanel />
      </section>
    </ConfiguratorProvider>
  );
}
