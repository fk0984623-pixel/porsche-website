/**
 * 3D Showroom configuration.
 *
 * To use a local model, drop your `.glb` / `.gltf` file into `public/models/`
 * and update `MODEL_PATH` below. The scene will automatically load and display it.
 *
 * Recommended: a glTF-PBR model exported from Blender / Maya / C4D with
 * metallic-roughness materials and a bundled `.env` or `.hdr` for reflections.
 */
export const SHOWROOM_CONFIG = {
  /** Path relative to the `public/` folder. */
  MODEL_PATH: "/models/porsche-911.glb",

  /** Fallback procedural mesh when no local model is present. */
  USE_PALLETE: false as const,

  /** Model transform adjustments — tune these to fit your specific model. */
  SCALE: 0.6,
  POSITION: [0, 0, 0] as [number, number, number],
  ROTATION: [0, 0, 0] as [number, number, number],
};
