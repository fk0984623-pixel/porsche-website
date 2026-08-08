"use client";

import { useEffect, useState, useCallback, type Ref } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, AlertCircle } from "lucide-react";
import { prefersReducedMotion } from "@/lib/utils";
import { galleryItems, type GalleryItem } from "@/lib/gallery";
import { useFocusTrap } from "@/components/a11y/useFocusTrap";

type LightboxProps = {
  item: GalleryItem | null;
  index: number;
  onClose: () => void;
  onNavigate: (dir: -1 | 1) => void;
};

function LightboxContent({
  item,
  index,
  onClose,
  onNavigate,
  reduce,
}: {
  item: GalleryItem;
  index: number;
  onClose: () => void;
  onNavigate: (dir: -1 | 1) => void;
  reduce: boolean;
}) {
  const [zoom, setZoom] = useState(1);
  const [imageError, setImageError] = useState(false);

  const toggleZoom = () => setZoom((prev) => (prev > 1 ? 1 : 1.5));

  return (
    <>
      <div className="relative z-20 flex w-full max-w-7xl items-center justify-between">
        <div className="font-mono text-xs uppercase tracking-[0.32em] text-gold/80">
          {index + 1} / {galleryItems.length}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne backdrop-blur-md transition-colors hover:border-gold/40 hover:bg-white/10 hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold/50"
          aria-label="Close modal"
        >
          <X size={20} />
        </motion.button>
      </div>

      <div className="relative flex size-full max-h-[80vh] max-w-6xl items-center justify-center overflow-hidden my-auto">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate(-1)}
          className="absolute left-2 z-20 hidden rounded-full border border-white/10 bg-white/5 p-3.5 text-champagne backdrop-blur-md hover:border-gold/40 hover:bg-white/10 hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold/50 md:flex"
          aria-label="Previous image"
        >
          <ChevronLeft size={24} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate(1)}
          className="absolute right-2 z-20 hidden rounded-full border border-white/10 bg-white/5 p-3.5 text-champagne backdrop-blur-md hover:border-gold/40 hover:bg-white/10 hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold/50 md:flex"
          aria-label="Next image"
        >
          <ChevronRight size={24} />
        </motion.button>

        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex size-full items-center justify-center"
        >
          {!imageError ? (
            <div
              className="relative size-full transition-transform duration-300 ease-out flex items-center justify-center"
              style={{ transform: `scale(${zoom})` }}
            >
              <Image
                src={item.src}
                alt={item.alt || "Luxury Showcase Detail"}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw"
                className="object-contain"
                onError={() => setImageError(true)}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-champagne/70 backdrop-blur-lg">
              <AlertCircle className="size-10 text-gold" />
              <p className="text-sm font-medium">Image could not be loaded</p>
            </div>
          )}

          {!imageError && (
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={toggleZoom}
              className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/60 px-4 py-2 text-xs text-champagne backdrop-blur-md hover:border-gold/40 hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold/50 flex items-center gap-2"
              aria-label={zoom > 1 ? "Zoom out" : "Zoom in"}
            >
              {zoom > 1 ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
              <span>{zoom > 1 ? "Reset Zoom" : "Zoom"}</span>
            </motion.button>
          )}
        </motion.div>
      </div>

      <div className="relative z-20 flex w-full max-w-xs items-center justify-between sm:hidden">
        <button
          onClick={() => onNavigate(-1)}
          className="flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne backdrop-blur-md active:border-gold/40 active:text-gold"
          aria-label="Previous image"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={() => onNavigate(1)}
          className="flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-champagne backdrop-blur-md active:border-gold/40 active:text-gold"
          aria-label="Next image"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </>
  );
}

export default function GalleryLightbox({
  item,
  index,
  onClose,
  onNavigate,
}: LightboxProps) {
  const reduce = prefersReducedMotion();
  const containerRef = useFocusTrap(!!item);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate(-1);
      if (e.key === "ArrowRight") onNavigate(1);
    },
    [item, onClose, onNavigate]
  );

  useEffect(() => {
    if (!item) return;
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, handleKeyDown]);

  useEffect(() => {
    if (!item) return;
    let startX = 0;
    let startY = 0;

    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;

      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        onNavigate(dx > 0 ? -1 : 1);
      }
    };

    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchend", onTouchEnd);
    };
  }, [item, onNavigate]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="lightbox"
          ref={containerRef as Ref<HTMLDivElement>}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery view: ${item.alt || "Automotive Image"}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.1 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[300] flex flex-col items-center justify-between bg-black/90 p-4 backdrop-blur-2xl sm:p-8"
        >
          {item && (
            <LightboxContent
              item={item}
              index={index}
              onClose={onClose}
              onNavigate={onNavigate}
              reduce={reduce}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
