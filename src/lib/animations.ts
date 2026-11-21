// Motion tokens. One timing system for every animation on the site.
// CSS mirrors (for CSS-only transitions) live in globals.css @theme.
//
// Principles: long, decelerating eases for entrances (expo/quart out);
// symmetric in-out only for things that both leave and arrive (overlays, wipes).
// No bounce or elastic except the magnetic button's spring-back.

export const ease = {
  /** Default entrance: fast start, long settle. */
  out: "expo.out",
  /** Softer entrance for body copy and small UI. */
  outSoft: "power3.out",
  /** Overlays, masks and wipes that cover then reveal. */
  inOut: "power4.inOut",
  /** Parallax and scrub: linear so scroll position maps 1:1. */
  scrub: "none",
} as const;

export const duration = {
  /** Hover and micro-interactions. */
  fast: 0.35,
  /** Body copy, UI elements. */
  base: 0.9,
  /** Headlines, image reveals. */
  slow: 1.3,
  /** Page and overlay transitions. */
  overlay: 0.8,
} as const;

export const stagger = {
  /** Characters. */
  chars: 0.02,
  /** Words. */
  words: 0.04,
  /** Lines and list items. */
  lines: 0.08,
  /** Cards and grid items. */
  items: 0.12,
} as const;

/** ScrollTrigger start positions, so entrances fire at a consistent point. */
export const trigger = {
  /** Section and element entrances. */
  enter: "top 82%",
  /** Large media that should start revealing a little earlier. */
  media: "top 90%",
} as const;

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
/** Desktop-only choreography (pinning, horizontal galleries, cursor). */
export const DESKTOP = "(min-width: 1024px)";
/** Pinned frames need vertical room; shorter windows keep native layouts. */
export const TALL_ENOUGH_TO_PIN = "(min-height: 560px)";
