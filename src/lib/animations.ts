// Shared motion tokens so every animation feels like part of one system.
export const ease = {
  out: "power3.out",
  inOut: "power3.inOut",
  expo: "expo.out",
} as const;

export const duration = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
} as const;

export const stagger = {
  tight: 0.04,
  base: 0.08,
} as const;

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
