/**
 * Premium Porsche 911 Configurator
 * Complete configuration system for real-time customization
 */

export type BodyColor =
  | "jet-black"
  | "arctic-white"
  | "gt-silver"
  | "guards-red"
  | "carmine-red"
  | "racing-yellow"
  | "shark-blue"
  | "gentian-blue"
  | "crayon";

export type WheelStyle = "sport-classic" | "sport-turbo" | "rs-spyder" | "carrera";

export type BrakeCaliper = "black" | "red" | "yellow" | "white";

export type InteriorTheme =
  | "black-leather"
  | "bordeaux-red"
  | "espresso-brown"
  | "cream-beige"
  | "two-tone";

export type AmbientLighting = "blue" | "purple" | "white" | "amber" | "red" | "green";

export type ExteriorFinish = "gloss" | "satin" | "matte";

export type CameraAngle = "front" | "rear" | "side" | "top" | "three-quarter";

export type EnvironmentMode = "studio" | "day" | "night" | "sunset";

export type ExperienceMode = "atmosphere" | "headlights" | "engine" | "rain";

export interface ConfiguratorState {
  bodyColor: BodyColor;
  wheelStyle: WheelStyle;
  brakeCaliper: BrakeCaliper;
  interiorTheme: InteriorTheme;
  ambientLighting: AmbientLighting;
  exteriorFinish: ExteriorFinish;
  cameraAngle: CameraAngle;
  environmentMode: EnvironmentMode;
  headlightsOn: boolean;
  engineRunning: boolean;
  rainEnabled: boolean;
}

export const DEFAULT_CONFIG: ConfiguratorState = {
  bodyColor: "guards-red",
  wheelStyle: "sport-classic",
  brakeCaliper: "red",
  interiorTheme: "black-leather",
  ambientLighting: "white",
  exteriorFinish: "gloss",
  cameraAngle: "three-quarter",
  environmentMode: "studio",
  headlightsOn: false,
  engineRunning: false,
  rainEnabled: false,
};

export const BODY_COLORS: Record<BodyColor, { name: string; hex: string; metallic: boolean }> = {
  "jet-black": { name: "Jet Black Metallic", hex: "#0a0a0a", metallic: true },
  "arctic-white": { name: "Arctic White", hex: "#f5f5f5", metallic: false },
  "gt-silver": { name: "GT Silver Metallic", hex: "#c0c0c0", metallic: true },
  "guards-red": { name: "Guards Red", hex: "#b32428", metallic: false },
  "carmine-red": { name: "Carmine Red", hex: "#8b0000", metallic: true },
  "racing-yellow": { name: "Racing Yellow", hex: "#f5d400", metallic: false },
  "shark-blue": { name: "Shark Blue", hex: "#1e3a5f", metallic: true },
  "gentian-blue": { name: "Gentian Blue", hex: "#4a6fa5", metallic: false },
  crayon: { name: "Crayon", hex: "#8b7355", metallic: false },
};

export const WHEEL_STYLES: Record<WheelStyle, { name: string; description: string }> = {
  "sport-classic": { name: "Sport Classic", description: "Classic 5-spoke design" },
  "sport-turbo": { name: "Sport Turbo", description: "Aggressive multi-spoke" },
  "rs-spyder": { name: "RS Spyder", description: "Lightweight track-focused" },
  carrera: { name: "Carrera", description: "Elegant 10-spoke design" },
};

export const BRAKE_CALIPER_COLORS: Record<BrakeCaliper, { name: string; hex: string }> = {
  black: { name: "Black", hex: "#1a1a1a" },
  red: { name: "Red", hex: "#dc2626" },
  yellow: { name: "Yellow", hex: "#fbbf24" },
  white: { name: "White", hex: "#f5f5f5" },
};

export const INTERIOR_THEMES: Record<InteriorTheme, { name: string; primary: string; secondary: string }> = {
  "black-leather": { name: "Black Leather", primary: "#1a1a1a", secondary: "#2a2a2a" },
  "bordeaux-red": { name: "Bordeaux Red", primary: "#722f37", secondary: "#5a252b" },
  "espresso-brown": { name: "Espresso Brown", primary: "#3c2415", secondary: "#2a1a0f" },
  "cream-beige": { name: "Cream Beige", primary: "#d4c4b0", secondary: "#b8a898" },
  "two-tone": { name: "Two-Tone Luxury", primary: "#1a1a1a", secondary: "#c9a86a" },
};

export const AMBIENT_LIGHTING_COLORS: Record<AmbientLighting, { name: string; hex: string }> = {
  blue: { name: "Blue", hex: "#3b82f6" },
  purple: { name: "Purple", hex: "#a855f7" },
  white: { name: "White", hex: "#ffffff" },
  amber: { name: "Amber", hex: "#f59e0b" },
  red: { name: "Red", hex: "#ef4444" },
  green: { name: "Green", hex: "#10b981" },
};

export const EXTERIOR_FINISHES: Record<ExteriorFinish, { name: string; roughness: number; metalness: number }> = {
  gloss: { name: "Gloss", roughness: 0.15, metalness: 0.9 },
  satin: { name: "Satin", roughness: 0.4, metalness: 0.85 },
  matte: { name: "Matte", roughness: 0.7, metalness: 0.8 },
};

export const CAMERA_ANGLES: Record<CameraAngle, { name: string; position: [number, number, number]; lookAt: [number, number, number] }> = {
  front: { name: "Front", position: [0, 1.5, 7], lookAt: [0, 0.8, 0] },
  rear: { name: "Rear", position: [0, 1.5, -7], lookAt: [0, 0.8, 0] },
  side: { name: "Side", position: [7, 1.5, 0], lookAt: [0, 0.8, 0] },
  top: { name: "Top", position: [0, 8, 0.1], lookAt: [0, 0, 0] },
  "three-quarter": { name: "3/4 View", position: [5, 2, 5], lookAt: [0, 0.5, 0] },
};

export const ENVIRONMENT_MODES: Record<EnvironmentMode, { name: string; preset: "studio" | "city" | "night" | "sunset"; intensity: number; blur: number }> = {
  studio: { name: "Luxury Studio", preset: "studio", intensity: 1.2, blur: 0.6 },
  day: { name: "Daylight", preset: "city", intensity: 1.0, blur: 0.3 },
  night: { name: "Night", preset: "night", intensity: 0.8, blur: 0.8 },
  sunset: { name: "Sunset", preset: "sunset", intensity: 1.1, blur: 0.5 },
};

export const EXPERIENCE_MODES: Record<ExperienceMode, { name: string; description: string }> = {
  atmosphere: { name: "Atmosphere", description: "Dynamic lighting environments" },
  headlights: { name: "Headlights", description: "Toggle headlights on/off" },
  engine: { name: "Engine", description: "Start the engine experience" },
  rain: { name: "Rain", description: "Cinematic rain mode" },
};
