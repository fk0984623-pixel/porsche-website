import { models } from "./models";

/**
 * A flat collection of high-quality automotive gallery images harvested from
 * the vehicle model data. Each entry is suitable for a fullscreen lightbox
 * or masonry grid preview.
 */
export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  /** Wide, tall, or square aspect — guides the masonry grid. */
  aspect: "wide" | "tall" | "square";
  /** Model this image belongs to (for filtering / attribution). */
  modelId: string;
  modelName: string;
};

export const galleryItems: GalleryItem[] = models.flatMap((model) => {
  const items: GalleryItem[] = [];
  // Primary image — always wide
  items.push({
    id: `${model.id}-hero`,
    src: model.image,
    alt: `${model.fullName} studio front-three-quarter view`,
    aspect: "wide",
    modelId: model.id,
    modelName: model.name,
  });
  // Gallery images
  model.gallery.forEach((g, i) =>
    items.push({
      id: `${model.id}-gallery-${i}`,
      src: g,
      alt: `${model.fullName} detail view ${i + 1}`,
      aspect: i % 3 === 0 ? "tall" : i % 3 === 1 ? "wide" : "square",
      modelId: model.id,
      modelName: model.name,
    })
  );
  return items;
});

/** Curated subset used for the hero video overlay previews. */
export const featuredGallery = galleryItems.slice(0, 8);