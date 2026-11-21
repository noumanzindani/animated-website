"use client";

import { useState, useSyncExternalStore, type RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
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
   * Below-the-fold entrances are built lazily, one viewport ahead.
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
  /** This instance's server HTML is what's on screen (hydration, no navigation yet). */
  firstPaint: boolean;
  /** Re-run because a media condition changed (resize), not a mount. */
  mediaChange: boolean;
  /** True while the component is unmounting or being hidden (cleanup is not a resize). */
  disposing: () => boolean;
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
      const firstPaint = wasHydrated && !hasNavigated();
      let settingUp = true;
      let disposing = false;
      const query = [desktopOnly && DESKTOP, media, "(prefers-reduced-motion: no-preference)"].filter(Boolean).join(" and ");
      // Under reduced motion no query matches, so content keeps its natural, visible state.
      mm.add(query, (_context, contextSafe) => {
        const safe: Safe = (fn) => (contextSafe ? (contextSafe(fn) as typeof fn) : fn);
        const mediaChange = !settingUp;
        const run = () => callback({ gsap, scope: el, contextSafe: safe, firstPaint, mediaChange, disposing: () => disposing });
        if (!entrance) return run();

        let cleanup: Cleanup;
        let unsubscribe: (() => void) | undefined;
        let observer: IntersectionObserver | undefined;
        const belowFold = () => el.getBoundingClientRect().top >= window.innerHeight;
        // After a client navigation the page is about to be reset to the top,
        // and the scroll position mid-commit is transient (it can sit at the
        // new page's very bottom). Judge by position in the document instead.
        const belowFoldOfTop = () => el.getBoundingClientRect().top + window.scrollY >= window.innerHeight;
        const build = () => {
          cleanup = run();
          // Built out of document order: keep ScrollTrigger's refresh order by position.
          ScrollTrigger.sort();
        };
        // Below the fold, build only when within one viewport of view: avoids
        // splitting and measuring every section at load (forced layouts, a
        // long task at the preloader reveal). If it reaches the screen before
        // it could be prepared (a fast jump), it stays as rendered.
        let frame = 0;
        const buildWhenNear = (afterNavigation = false) => {
          if (!(afterNavigation ? belowFoldOfTop() : belowFold())) return build();
          observer = new IntersectionObserver(
            safe((entries: IntersectionObserverEntry[]) => {
              if (!entries.some((e) => e.isIntersecting)) return;
              observer?.disconnect();
              if (belowFold()) build();
            }),
            { rootMargin: "0px 0px 100% 0px" },
          );
          // After a navigation, start observing once the scroll reset has landed.
          if (afterNavigation) frame = requestAnimationFrame(() => (frame = requestAnimationFrame(() => observer?.observe(el))));
          else observer.observe(el);
        };

        if (!firstPaint) {
          // Client-side mount (or re-show): on-screen entrances build before paint.
          buildWhenNear(true);
        } else if (introPlaying()) {
          unsubscribe = onIntroReveal(
            safe((animated: boolean) => {
              if (animated || belowFold()) buildWhenNear();
            }),
          );
        } else if (belowFold()) {
          buildWhenNear();
        }
        return () => {
          unsubscribe?.();
          cancelAnimationFrame(frame);
          observer?.disconnect();
          if (typeof cleanup === "function") cleanup();
        };
      });
      settingUp = false;
      return () => {
        disposing = true;
        mm.revert();
      };
    },
    { scope, dependencies },
  );
}
