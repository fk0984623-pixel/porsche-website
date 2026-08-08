import type Lenis from "lenis";

/**
 * Module-level singleton handle to the active Lenis instance.
 * Lets any component request a smooth programmatic scroll.
 */
let lenis: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis(): Lenis | null {
  return lenis;
}

/** Smooth-scroll to a CSS selector, element, or pixel offset. */
export function scrollToTarget(
  target: string | number | HTMLElement,
  offset = 0
) {
  if (!lenis) return;
  lenis.scrollTo(target, {
    offset,
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
}