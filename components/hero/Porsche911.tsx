"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Realistic Porsche 911 — a studio-lit side-profile photograph served from
 * Flickr's public CDN (dark, low-key treatment to match the hero).
 *
 * Rendered as a responsive <img> cropped (object-cover) to the same wide
 * cinema aspect ratio as the previous vector car, so the surrounding layout
 * and the GSAP/ScrollTrigger animations on `.hero-car` are unaffected.
 * The `flip` prop mirrors the image for the soft floor reflection.
 */
export default function Porsche911({
  className,
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-ink to-onyx",
          flip && "-scale-y-100",
          className
        )}
        style={{ aspectRatio: "1200 / 500" }}
        aria-hidden
      >
        <span className="font-display text-2xl text-gold/60 sm:text-3xl">911</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- explicit requirement: plain <img> with an external public URL
    <img
      src="https://live.staticflickr.com/2806/9266140568_2d918fb007_b.jpg"
      alt="Porsche 911 studio profile view"
      width={1024}
      height={683}
      loading="eager"
      fetchPriority="high"
      decoding="async"
      draggable={false}
      onError={() => setError(true)}
      className={cn(
        "block h-auto w-full select-none object-cover",
        flip && "-scale-y-100",
        className
      )}
      style={{ aspectRatio: "1200 / 500", objectPosition: "50% 40%" }}
    />
  );
}