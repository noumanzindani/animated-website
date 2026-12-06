"use client";

import { useRef } from "react";
import { SplitText } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { duration, ease, stagger } from "@/lib/animations";

/**
 * Hero choreography. Renders the hero <section>; its children stay server
 * components and opt in with data attributes:
 * - [data-hero-eyebrow], [data-hero-title] (split into words), [data-hero-frame]
 *   (slider frame: clip-path wipe; the active slide's img settles from a zoom), [data-hero-card],
 *   [data-hero-fade] (copy, CTAs, scroll cue; staggered).
 * - [data-hero-drift] / [data-hero-title]: desktop scroll parallax.
 *
 * The entrance is gated by useGsap's `entrance` option: after the preloader,
 * on client navigation and Activity re-show, never over server HTML that is
 * already painted (reload in the same session).
 */
export function HeroMotion({ children, ...props }: React.ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);

  useGsap(
    ({ gsap, scope }) => {
      const q = gsap.utils.selector(scope);
      const title = q("[data-hero-title]")[0];
      // Split at play time (fonts are ready by now), and revert when done so
      // the headline reflows natively on resize afterwards.
      const split = title ? SplitText.create(title, { type: "words,lines", mask: "lines" }) : null;

      gsap
        .timeline({ defaults: { ease: ease.out }, onComplete: () => split?.revert() })
        .from(q("[data-hero-eyebrow]"), { yPercent: 100, opacity: 0, duration: duration.base }, 0)
        .from(split?.words ?? [], { yPercent: 115, duration: duration.slow, stagger: 0.07 }, 0.05)
        .from(q("[data-hero-frame]"), { clipPath: "inset(100% 0% 0% 0%)", duration: duration.slow, ease: ease.inOut }, 0.15)
        .from(q("[data-hero-frame] [data-active] img"), { scale: 1.25, duration: duration.slow * 1.6 }, 0.15)
        .from(q("[data-hero-card]"), { y: 60, rotate: -4, opacity: 0, duration: duration.slow }, 0.75)
        .from(q("[data-hero-fade]"), { y: 28, opacity: 0, duration: duration.base, stagger: stagger.items }, 0.6);
    },
    ref,
    { entrance: true },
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
