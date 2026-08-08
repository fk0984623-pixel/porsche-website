export const site = {
  name: "PORSCHE",
  tagline: "The Dream. Realised.",
  description:
    "For over 75 years, Porsche has distilled the pure joy of driving into machines of soul and precision. The 911 — an icon, forever reinterpreted.",
  url: "https://porsche.example.com",
} as const;

export type NavItem = {
  label: string;
  href: string;
  section: string;
};

/**
 * Placeholder anchors — only the hero phase is built, so each link glides
 * back to the top for now. Future phases will map these to real sections.
 */
export const navItems: NavItem[] = [
  { label: "Models", href: "#top", section: "models" },
  { label: "Motorsport", href: "#top", section: "motorsport" },
  { label: "Heritage", href: "#top", section: "heritage" },
  { label: "Experience", href: "#top", section: "experience" },
];
