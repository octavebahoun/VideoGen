// src/design.ts
// Toutes les constantes visuelles centralisées ici

export const FPS = 30;
export const WIDTH = 1280;
export const HEIGHT = 720;
export const getDimensions = (format?: string) => {
  return format === "9:16"
    ? { width: 1080, height: 1920 }
    : { width: WIDTH, height: HEIGHT };
};
export const SLIDE_DURATION_FRAMES = 300; // 10 secondes par slide

// ─── Palette de couleurs Premium (Dark UI + Neons) ─────────────────────
export const PALETTES = {
  yellow: {
    bg: "#121212", // Fond sombre
    badge: "rgba(253, 224, 71, 0.1)", // Halo fond transparent
    accent: "#fde047", // yellow-300
    border: "rgba(253, 224, 71, 0.4)",
    highlight: "linear-gradient(90deg, #ca8a04, #fef08a)", // gradient premium
    stabilo: "stabilo-yellow", // (historique pour la rétro-compatibilité css)
  },
  blue: {
    bg: "#0a0a0a", // Noir pur
    badge: "rgba(59, 130, 246, 0.1)",
    accent: "#60a5fa", // blue-400
    border: "rgba(59, 130, 246, 0.4)",
    highlight: "linear-gradient(90deg, #2563eb, #93c5fd)",
    stabilo: "stabilo-blue",
  },
  pink: {
    bg: "#110F11", // Noir teinté
    badge: "rgba(236, 72, 153, 0.1)",
    accent: "#f472b6", // pink-400
    border: "rgba(236, 72, 153, 0.4)",
    highlight: "linear-gradient(90deg, #db2777, #fbcfe8)",
    stabilo: "stabilo-pink",
  },
  green: {
    bg: "#0d130f", // Noir forest
    badge: "rgba(34, 197, 94, 0.1)",
    accent: "#4ade80", // green-400
    border: "rgba(34, 197, 94, 0.4)",
    highlight: "linear-gradient(90deg, #16a34a, #bbf7d0)",
    stabilo: "stabilo-green",
  },
} as const;

export type PaletteKey = keyof typeof PALETTES;

// ─── Bordures Premium (glass UI / arrondis parfaits) ─────────────────
export const BORDERS = {
  sketch: "16px", // Arrondi doux
  sketchAlt: "24px", // Arrondi plus prononcé
  sketchSm: "8px", // Petit arrondi UI classique
  sketchCard: "20px", // Style carte
};

// ─── Typographie ──────────────────────────────────────────────────────
export const FONTS = {
  black: 'Outfit, "Inter", system-ui, sans-serif',
  body: "Inter, system-ui, sans-serif",
  mono: '"JetBrains Mono", "Fira Code", monospace',
};

// ─── Fond sombre quadrillé (dots subtils) ─────────────────────────────
export const DOT_BG = `radial-gradient(circle, rgba(255, 255, 255, 0.08) 1.2px, transparent 1.2px)`;
export const DOT_SIZE = "24px 24px";

// ─── Helpers ─────────────────────────────────────────────────────────
export function getPalette(couleur?: string) {
  return PALETTES[(couleur as PaletteKey) ?? "blue"];
}
