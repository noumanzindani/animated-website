"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DESKTOP } from "@/lib/animations";

type Options = {
  dependencies?: unknown[];
  /** Run only at desktop widths (pinning, horizontal scroll, parallax). Reverted on resize below. */
  desktopOnly?: boolean;
};

/**
 * The one entry point for component animations.
 * - Scoped to `scope` (selector strings resolve inside it).
 * - Skipped entirely under prefers-reduced-motion: content stays in its
 *   natural, fully visible state.
 * - Everything created inside (tweens, ScrollTriggers, SplitText) is
 *   reverted automatically on unmount via gsap.context/matchMedia.
 */
export function useGsap(
  callback: (ctx: { gsap: typeof gsap; scope: HTMLElement }) => void | (() => void),
  scope: RefObject<HTMLElement | null>,
  { dependencies = [], desktopOnly = false }: Options = {},
) {
  useGSAP(
    () => {
      const el = scope.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      const query = desktopOnly ? `${DESKTOP} and (prefers-reduced-motion: no-preference)` : "(prefers-reduced-motion: no-preference)";
      // Under reduced motion no query matches, so content keeps its natural, visible state.
      mm.add(query, () => callback({ gsap, scope: el }));
      return () => mm.revert();
    },
    { scope, dependencies },
  );
}
