"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type SpecCounterProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
};

/**
 * Animated numeric counter that tweens from 0 to `value` the first time it
 * scrolls into view (60fps, driven by GSAP on the requestAnimationFrame ticker).
 */
export default function SpecCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.8,
  className,
}: SpecCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const render = (v: number) => {
      const num = decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString();
      el.textContent = `${prefix}${num}${suffix}`;
    };

    if (done.current) return;
    // static fallback before the observer fires (also avoids layout jump)
    render(0);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !done.current) {
            done.current = true;
            const o = { v: 0 };
            gsap.to(o, {
              v: value,
              duration,
              ease: "power2.out",
              onUpdate: () => render(o.v),
            });
            obs.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, decimals, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}