"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { galleryItems, type GalleryItem } from "@/lib/gallery";
import { cn } from "@/lib/utils";
import GalleryLightbox from "@/components/sections/GalleryLightbox";

/**
 * Immersive masonry gallery with a fullscreen lightbox.
 * Features: lazy loading, image preloading, keyboard + swipe
 * navigation, smooth zoom, glass UI controls, and elegant transitions.
 */
export default function PremiumGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<GalleryItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const open = (item: GalleryItem, idx: number) => {
    setActiveIndex(idx);
    const neighbors = [
      galleryItems[idx - 1],
      galleryItems[idx + 1],
    ].filter(Boolean) as GalleryItem[];
    neighbors.forEach((n) => {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = n.src;
      document.head.appendChild(link);
    });
    setActive(item);
  };

  const close = () => setActive(null);
  const navigate = (dir: -1 | 1) => {
    const next = (activeIndex + dir + galleryItems.length) % galleryItems.length;
    setActiveIndex(next);
    setActive(galleryItems[next]);
  };

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative bg-void py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2 className="display-hero mb-2 text-4xl text-champagne sm:text-5xl lg:text-6xl">
          Gallery
        </h2>
        <p className="mb-12 max-w-xl text-base text-mist/80">
          A curated collection of the Porsche lineage — studio stills, detail
          shots, and track moments captured in light.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {galleryItems.map((item, i) => (
            <GalleryTile
              key={item.id}
              item={item}
              index={i}
              onClick={() => open(item, i)}
            />
          ))}
        </div>
      </div>

      <GalleryLightbox
        item={active}
        index={activeIndex}
        onClose={close}
        onNavigate={navigate}
      />
    </section>
  );
}

type GalleryTileProps = {
  item: GalleryItem;
  index: number;
  onClick: () => void;
};

function GalleryTile({ item, index, onClick }: GalleryTileProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
      className="group relative cursor-pointer overflow-hidden rounded-xl"
      onClick={onClick}
    >
      <div className="relative aspect-[3/4]">
        {!loaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-ink/50 to-ink/30" />
        )}
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={cn(
            "object-cover object-center transition-all duration-[1.2s] ease-out",
            "group-hover:scale-105",
            loaded ? "opacity-100 blur-0" : "opacity-0 blur-sm"
          )}
        />
        <div
          className={cn(
            "absolute inset-0 opacity-0 transition-opacity duration-500",
            "group-hover:opacity-100"
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-champagne/90">
            <span>{item.modelName}</span>
            <ZoomIn className="size-4 text-gold/60" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}