"use client";

import { useEffect, useCallback, useState, type Ref } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { Model } from "@/lib/models";
import SpecsPanel from "@/components/showcase/SpecsPanel";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useFocusTrap } from "@/components/a11y/useFocusTrap";

type GalleryModalProps = {
  model: Model | null;
  onClose: () => void;
};

export default function GalleryModal({ model, onClose }: GalleryModalProps) {
  const [idx, setIdx] = useState(0);
  const imgs = model ? [model.image, ...model.gallery] : [];
  const containerRef = useFocusTrap(!!model);

  const go = useCallback(
    (dir: -1 | 1) => {
      setIdx((i) => (i + dir + imgs.length) % imgs.length);
    },
    [imgs.length]
  );

    useEffect(() => {
    if (!model) return;
    const t = window.setTimeout(() => setIdx(0), 0);
    return () => clearTimeout(t);
  }, [model]);

  useEffect(() => {
    if (!model) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [model, onClose, go]);

  useEffect(() => {
    if (!model) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [model]);

  return (
    <AnimatePresence>
      {model && (
        <motion.div
          ref={containerRef as Ref<HTMLDivElement>}
          key={model.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className="fixed inset-0 z-[200]"
          role="dialog"
          aria-modal="true"
          aria-label={`${model.fullName} gallery`}
        >
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-2xl" onClick={onClose} />

          <div className="relative z-10 flex h-full flex-col">
            {/* Top bar */}
            <div className="flex items-center justify-between px-5 py-4 sm:px-8 sm:py-6">
              <div>
                <p className="section-label mb-1">{model.label}</p>
                <h2 className="font-display text-2xl text-champagne sm:text-3xl">{model.fullName}</h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close gallery"
                className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne transition-colors hover:border-gold/40 hover:text-gold"
              >
                <X size={18} />
              </button>
            </div>
            {/* Stage */}
            <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center gap-4 px-4 sm:gap-6 sm:px-8">
              <button
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="hidden shrink-0 size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne transition-colors hover:border-gold/40 hover:text-gold sm:flex"
              >
                <ChevronLeft size={22} />
              </button>

              <div className="relative flex-1 overflow-hidden rounded-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative aspect-[16/9] w-full"
                  >
                    <Image
                      src={imgs[idx]}
                      alt={`${model.fullName} — view ${idx + 1} of ${imgs.length}`}
                      fill
                      priority
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                onClick={() => go(1)}
                aria-label="Next image"
                className="hidden shrink-0 size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne transition-colors hover:border-gold/40 hover:text-gold sm:flex"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Bottom: counter + specs */}
            <div className="mx-auto w-full max-w-7xl px-5 pb-6 sm:px-8 sm:pb-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.32em] text-gold/80">
                  {idx + 1} / {imgs.length}
                </p>
                <div className="w-full lg:max-w-md">
                  <SpecsPanel specs={model.specs} engine={model.specs.engine} accent={model.accent} />
                </div>
              </div>
            </div>

            {/* Mobile prev/next */}
            <div className="pointer-events-none fixed inset-x-0 bottom-6 z-20 flex justify-between px-5 sm:hidden">
              <button
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="pointer-events-auto flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next image"
                className="pointer-events-auto flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}