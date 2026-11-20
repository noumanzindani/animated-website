"use client";

import { useState, useSyncExternalStore, type RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DESKTOP } from "@/lib/animations";
import { hasNavigated, introPlaying, onIntroReveal } from "@/lib/intro";

type Options = {
  dependencies?: unknown[];
  /** Run only at desktop widths (pinning, horizontal scroll, parallax). Reverted on resize below. */
  desktopOnly?: boolean;
  /** Extra media condition, ANDed in (e.g. a minimum height for pinned frames). */
  media?: string;
  /**
   * The callback creates an entrance (content starts hidden). Gate it so
   * server HTML that is already on screen never flashes out and back:
   * - client-side mount, or any time after the first navigation: run now;
   * - first paint with the preloader: run as the preloader lifts;
   * - first paint without it (reload, failsafe): run only if the element
   *   is entirely below the viewport (it will animate when scrolled to);
   *   anything already visible stays as rendered.
   */
  entrance?: boolean;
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

type Cleanup = void | (() => void);

const noopSubscribe = () => () => {};

/**
 * True only for an instance hydrated from server HTML (React uses the server
 * snapshot during hydration), false when mounted by a client navigation.
 * Captured once, so it is stable for the life of the instance.
 */
export function useWasHydrated() {
  const hydrating = useSyncExternalStore(
    noopSubscribe,
    () => false,
    () => true,
  );
  const [wasHydrated] = useState(hydrating);
  return wasHydrated;
}

/**
 * The one entry point for component animations.
 * - Scoped to `scope` (selector strings resolve inside it).
 * - Skipped entirely under prefers-reduced-motion: content stays in its
 *   natural, fully visible state.
 * - Everything created inside (tweens, ScrollTriggers, SplitText) is
 *   reverted automatically on unmount via gsap.context/matchMedia.
 */
export function useGsap(
  callback: (ctx: Ctx) => Cleanup,
  scope: RefObject<HTMLElement | null>,
  { dependencies = [], desktopOnly = false, media, entrance = false }: Options = {},
) {
  const wasHydrated = useWasHydrated();

  useGSAP(
    () => {
      const el = scope.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      const query = [desktopOnly && DESKTOP, media, "(prefers-reduced-motion: no-preference)"].filter(Boolean).join(" and ");
      // Under reduced motion no query matches, so content keeps its natural, visible state.
      mm.add(query, (_context, contextSafe) => {
        const safe: Safe = (fn) => (contextSafe ? (contextSafe(fn) as typeof fn) : fn);
        const run = () => callback({ gsap, scope: el, contextSafe: safe });
        if (!entrance || !wasHydrated || hasNavigated()) return run();

        let cleanup: Cleanup;
        let unsubscribe: (() => void) | undefined;
        const belowFold = () => el.getBoundingClientRect().top >= window.innerHeight;
        if (introPlaying()) {
          unsubscribe = onIntroReveal(
            safe((animated: boolean) => {
              if (animated || belowFold()) cleanup = run();
            }),
          );
        } else if (belowFold()) {
          cleanup = run();
        }
        return () => {
          unsubscribe?.();
          if (typeof cleanup === "function") cleanup();
        };
      });
      return () => mm.revert();
    },
    { scope, dependencies },
  );
}
