"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { SplitText } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { duration, ease, stagger } from "@/lib/animations";
import { hasNavigated, introPlaying, onIntroReveal } from "@/lib/intro";

const noopSubscribe = () => () => {};

/**
 * True only for an instance hydrated from server HTML (the server snapshot is
 * used during hydration), false when mounted by a client-side navigation.
 * Captured once so it is stable for the life of the instance.
 */
function useWasHydrated() {
  const hydrating = useSyncExternalStore(
    noopSubscribe,
    () => false,
    () => true,
  );
  const [wasHydrated] = useState(hydrating);
  return wasHydrated;
}

/**
 * Hero choreography. Renders the hero <section>; its children stay server
 * components and opt in with data attributes:
 * - [data-hero-eyebrow], [data-hero-title] (split into words), [data-hero-frame]
 *   (image box: clip-path wipe; its img settles from a zoom), [data-hero-card],
 *   [data-hero-fade] (copy, CTAs, scroll cue; staggered).
 * - [data-hero-drift] / [data-hero-title]: desktop scroll parallax.
 *
 * When the entrance plays:
 * - After the preloader lifts (first visit of the session).
 * - Immediately on client-side navigation to the page (mounted before paint,
 *   so nothing flickers).
 * - Never on a hydrated first paint without a preloader (reload in the same
 *   session, failsafe): the server HTML is already on screen, so replaying
 *   would flash it out and back in. Once any client navigation has happened,
 *   a re-shown hydrated instance (Activity, after navigating back) plays too.
 */
export function HeroMotion({ children, ...props }: React.ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);
  const wasHydrated = useWasHydrated();

  useGsap(
    ({ gsap, scope, contextSafe }) => {
      const play = () => {
        const q = gsap.utils.selector(scope);
        const title = q("[data-hero-title]")[0];
        // Split at play time (fonts are ready by now), and revert when done so
        // the headline reflows natively on resize afterwards.
        const split = title ? SplitText.create(title, { type: "words,lines", mask: "lines" }) : null;

        gsap
          .timeline({ defaults: { ease: ease.out }, onComplete: () => split?.revert() })
          .from(q("[data-hero-eyebrow]"), { yPercent: 100, autoAlpha: 0, duration: duration.base }, 0)
          .from(split?.words ?? [], { yPercent: 115, duration: duration.slow, stagger: 0.07 }, 0.05)
          .from(q("[data-hero-frame]"), { clipPath: "inset(100% 0% 0% 0%)", duration: duration.slow, ease: ease.inOut }, 0.15)
          .from(q("[data-hero-frame] img"), { scale: 1.25, duration: duration.slow * 1.6 }, 0.15)
          .from(q("[data-hero-card]"), { y: 60, rotate: -4, autoAlpha: 0, duration: duration.slow }, 0.75)
          .from(q("[data-hero-fade]"), { y: 28, autoAlpha: 0, duration: duration.base, stagger: stagger.items }, 0.6);
      };

      // The server-rendered hero on the document's first paint.
      if (wasHydrated && !hasNavigated()) {
        if (!introPlaying()) return;
        return onIntroReveal(contextSafe((animated: boolean) => animated && play()));
      }
      play();
    },
    ref,
  );

  // Desktop parallax: the image drifts slower than the page, the headline a touch faster.
  useGsap(
    ({ gsap, scope }) => {
      const scrollTrigger = { trigger: scope, start: "top top", end: "bottom top", scrub: true };
      gsap.to(scope.querySelectorAll("[data-hero-drift]"), { yPercent: 10, ease: ease.scrub, scrollTrigger });
      gsap.to(scope.querySelectorAll("[data-hero-title]"), { yPercent: -18, ease: ease.scrub, scrollTrigger });
    },
    ref,
    { desktopOnly: true },
  );

  return (
    <section ref={ref} {...props}>
      {children}
    </section>
  );
}
