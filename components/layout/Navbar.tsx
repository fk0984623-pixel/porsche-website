"use client";

import { useEffect, useState, type MouseEvent, type Ref } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import Logo from "@/components/layout/Logo";
import Magnetic from "@/components/ui/Magnetic";
import Button from "@/components/ui/Button";
import { navItems } from "@/lib/site";
import { scrollToTarget } from "@/lib/lenis";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/components/a11y/useFocusTrap";

/**
 * Transparent glass navbar. Sits flush over the hero, then slides into a
 * frosted-glass bar once the page scrolls. Includes a fullscreen mobile menu.
 */
export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useFocusTrap(open);

  useEffect(() => {
    const update = () => setScrolled(scrollY.get() > 32);
    const unsub = scrollY.on("change", update);
    update();
    return () => unsub();
  }, [scrollY]);

  // Lock scroll when the mobile menu is open.
  useEffect(() => {
    document.documentElement.classList.toggle("overflow-hidden", open);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.classList.remove("overflow-hidden");
      document.body.style.overflow = "";
    };
  }, [open]);

  const goTo = (href: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Small delay so the menu can begin closing before we scroll.
    setTimeout(() => scrollToTarget(href), open ? 200 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-white/5 bg-void/60 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.35)]"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          <Logo />

          {/* Desktop links */}
          <ul className="hidden items-center gap-9 lg:flex">
            {navItems.map((item) => (
              <li key={item.section}>
                <Magnetic strength={0.25}>
                  <a
                    href={item.href}
                    onClick={goTo(item.href)}
                    className="group relative font-mono text-[0.72rem] uppercase tracking-[0.26em] text-mist transition-colors duration-300 hover:text-champagne"
                  >
                    <span className="relative">
                      <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
                      {item.label}
                    </span>
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button size="md" href="#top" onClick={goTo("#top")}>
              Reserve
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-[60] flex size-10 items-center justify-center lg:hidden"
          >
            <div className="flex w-6 flex-col gap-[7px]">
              <motion.span
                animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                className="block h-px w-full bg-champagne"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1 }}
                className="block h-px w-full bg-champagne"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="block h-px w-full bg-champagne"
              />
            </div>
          </button>
        </nav>
      </motion.header>

      {/* Fullscreen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            ref={menuRef as Ref<HTMLDivElement>}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[55] flex flex-col justify-center bg-void/90 px-8 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.section}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + i * 0.08,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <a
                    href={item.href}
                    onClick={goTo(item.href)}
                    className="group flex items-baseline gap-4 py-3"
                  >
                    <span className="font-mono text-xs text-gold/70">
                      0{i + 1}
                    </span>
                    <span className="display-hero text-3xl text-champagne transition-colors duration-300 group-hover:text-gold-light sm:text-4xl lg:text-5xl">
                      {item.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-12"
            >
              <Button
                size="lg"
                href="#top"
                onClick={goTo("#top")}
                className="w-full"
              >
                Reserve your Porsche
              </Button>
            </motion.div>

            <div className="hairline my-10" />
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-mist">
              Porsche — The Dream. Realised.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
