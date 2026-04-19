// src/animations.ts
// Animations Remotion NATIVES uniquement — frame-based, déterministes.
// NE PAS utiliser framer-motion dans le renderer : il utilise requestAnimationFrame
// (temps réel) incompatible avec le rendu frame-par-frame de Remotion.

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// ─── Spring (bounce naturel) ────────────────────────────────────────
export function useSpring(
  delay = 0,
  config?: { damping?: number; stiffness?: number; mass?: number },
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: frame - delay,
    fps,
    config: {
      damping: config?.damping ?? 14,
      stiffness: config?.stiffness ?? 180,
      mass: config?.mass ?? 0.8,
    },
  });
}

// ─── Fade + slide depuis le bas ─────────────────────────────────────
export function useFadeUp(delay = 0, distance = 30) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 220 },
  });
  return {
    opacity: interpolate(progress, [0, 1], [0, 1]),
    transform: `translateY(${interpolate(progress, [0, 1], [distance, 0])}px)`,
  };
}

// ─── Fade + slide depuis la droite ──────────────────────────────────
export function useSlideInRight(delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 200 },
  });
  return {
    opacity: interpolate(progress, [0, 1], [0, 1]),
    transform: `translateX(${interpolate(progress, [0, 1], [60, 0])}px) rotate(${interpolate(progress, [0, 1], [1, 0])}deg)`,
  };
}

// ─── Pop (scale + rotation) ──────────────────────────────────────────
export function usePop(delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 10, stiffness: 250, mass: 0.6 },
  });
  return {
    opacity: interpolate(progress, [0, 1], [0, 1]),
    transform: `scale(${interpolate(progress, [0, 1], [0.7, 1])}) rotate(${interpolate(progress, [0, 1], [-4, 0])}deg)`,
  };
}

// ─── Fade simple sur N frames ────────────────────────────────────────
export function useFade(delay = 0, durationFrames = 20) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { opacity };
}

// ─── Croissance de largeur 0 → 100% (effet "stabilo dessiné") ───────
export function useGrowWidth(delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  return {
    width: `${interpolate(progress, [0, 1], [0, 100])}%`,
  };
}

// ─── Stagger helper : retourne le delay en frames pour l'élément i ──
export function staggerDelay(i: number, baseDelay = 10, step = 8): number {
  return baseDelay + i * step;
}
