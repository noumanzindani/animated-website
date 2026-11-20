"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DESKTOP } from "@/lib/animations";

type Options = {
  dependencies?: unknown[];
  /** Run only at desktop widths (pinning, horizontal scroll, parallax). Reverted on resize below. */
  desktopOnly?: boolean;
};

type Safe = <A extends unknown[]>(fn: (...args: A) => void) => (...args: A) => void;

type Ctx = {
  gsap: typeof gsap;
  scope: HTMLElement;
  /**
   * Wrap any function that creates animations LATER (event handlers,
   * timeouts, signal callbacks) so what it creates is still recorded and
   * reverted with this component. Synchronous code doesn't need it.
   */
  contextSafe: Safe;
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
  callback: (ctx: Ctx) => void | (() => void),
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
      mm.add(query, (_context, contextSafe) => {
        const safe: Safe = (fn) => (contextSafe ? (contextSafe(fn) as typeof fn) : fn);
        return callback({ gsap, scope: el, contextSafe: safe });
      });
      return () => mm.revert();
    },
    { scope, dependencies },
  );
}
