"use client";

import { useRef } from "react";
import { SplitText } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { DESKTOP, duration, ease, stagger, trigger } from "@/lib/animations";

/**
 * Footer choreography. Renders the <footer>; its children stay server
 * components and opt in with data attributes:
 * - [data-footer-rule]: hairline draws in from the left;
 * - [data-footer-tagline]: words rise through line masks;
 * - [data-footer-card]: the brand card rises and settles from a slight scale;
 * - [data-footer-item]: link columns and the top-row controls rise in sequence;
 * - [data-footer-lockup]: the emblem's bars sweep in and the wordmark's
 *   letters rise. On desktop this is scrubbed to scroll, so the lockup
 *   assembles as the page ends; elsewhere it plays once.
 * The footer lives in the root layout and persists across navigations, so
 * each part plays once per page load. Nothing runs under reduced motion.
 */
export function FooterMotion({ children, ...props }: React.ComponentProps<"footer">) {
  const ref = useRef<HTMLElement>(null);

  useGsap(
    ({ gsap, scope }) => {
      const q = gsap.utils.selector(scope);
      const tagline = q("[data-footer-tagline]")[0];
      const split = tagline ? SplitText.create(tagline, { type: "words,lines", mask: "lines", aria: "none" }) : null;
      gsap
        .timeline({
          defaults: { ease: ease.out },
          scrollTrigger: { trigger: scope, start: trigger.enter, once: true },
          onComplete: () => split?.revert(),
        })
        .from(q("[data-footer-rule]"), { scaleX: 0, transformOrigin: "0% 50%", duration: duration.slow, ease: ease.inOut }, 0)
        .from(split?.words ?? [], { yPercent: 115, duration: duration.slow, stagger: stagger.words }, 0.2)
        .from(q("[data-footer-card]"), { y: 40, scale: 0.96, opacity: 0, duration: duration.slow }, 0.3)
        .from(q("[data-footer-item]"), { y: 28, opacity: 0, duration: duration.base, ease: ease.outSoft, stagger: stagger.items }, 0.45);
    },
    ref,
    { entrance: true },
  );

  useGsap(
    ({ gsap, scope }) => {
      const lockup = scope.querySelector<HTMLElement>("[data-footer-lockup]");
      const word = lockup?.querySelector("[data-footer-word]");
      if (!lockup || !word) return;
      const split = SplitText.create(word, { type: "chars,lines", mask: "lines", aria: "none" });
      const scrub = window.matchMedia(DESKTOP).matches;
      gsap
        .timeline({
          defaults: { ease: scrub ? ease.scrub : ease.out },
          scrollTrigger: scrub
            ? { trigger: lockup, start: "top bottom", end: "bottom bottom", scrub: 0.8 }
            : { trigger: lockup, start: trigger.media, once: true },
          onComplete: scrub ? undefined : () => split.revert(),
        })
        .from(lockup.querySelectorAll("[data-logo-bar]"), {
          xPercent: -45,
          opacity: 0,
          duration: duration.slow,
          stagger: 0.12,
          ease: scrub ? ease.scrub : ease.out,
        }, 0)
        .from(split.chars, { yPercent: 115, duration: duration.slow, stagger: 0.06 }, 0.1);
    },
    ref,
    { entrance: true },
  );

  return (
    <footer ref={ref} {...props}>
      {children}
    </footer>
  );
}
