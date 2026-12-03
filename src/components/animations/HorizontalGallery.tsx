"use client";

import { useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { TALL_ENOUGH_TO_PIN, ease } from "@/lib/animations";
import { getLenis } from "@/lib/scroll";
import { cn } from "@/lib/utils";

/**
 * Desktop horizontal gallery: the section pins and vertical scrolling moves
 * the track sideways.
 *
 * Without it (below desktop width, windows shorter than 560px, reduced
 * motion, no JS) the track is a
 * native horizontal scroll container at desktop sizes and stacks naturally
 * below, so every card is always reachable.
 *
 * Keyboard: when a card receives focus, the page scrolls to the point where
 * that card is in view, instead of the browser scrolling the (clipped) track.
 *
 * Pins the closest <section>. Children are the track items; mark each
 * focusable item `data-gallery-item`.
 *
 * Right-to-left pages: the track starts at the right edge and travels the
 * other way (positive x); focus offsets are measured from the start edge.
 */
export function HorizontalGallery({
  children,
  className,
  trackClassName,
}: {
  children: React.ReactNode;
  className?: string;
  trackClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(
    ({ gsap, scope, firstPaint, mediaChange, disposing }) => {
      const track = scope.firstElementChild as HTMLElement;
      const pinTarget = (scope.closest("section") ?? scope) as HTMLElement;
      // clip, not hidden: a hidden box still scrolls itself to a focused
      // child, which would stack on top of the transform.
      gsap.set(scope, { overflowX: "clip" });

      const rtl = getComputedStyle(scope).direction === "rtl";
      const distance = () => Math.max(0, track.scrollWidth - scope.clientWidth);
      const tween = gsap.to(track, {
        x: () => (rtl ? distance() : -distance()),
        ease: ease.scrub,
        scrollTrigger: {
          trigger: pinTarget,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      const st = tween.scrollTrigger as ScrollTrigger;

      // Pinning adds the travel distance as spacing below the section. If the
      // section is already above the viewport, keep what's on screen in place
      // by shifting the scroll position by the same amount; undo it when the
      // pin is removed. Only for a hard load (reload / #hash restored mid-page)
      // and resizes across the breakpoint: after a client navigation the page
      // resets to the top, and the scroll position mid-commit is transient.
      const compensate = (sign: 1 | -1) => {
        if (pinTarget.getBoundingClientRect().bottom > 0) return;
        const by = sign * (st.end - st.start);
        const lenis = getLenis();
        // Lenis caches the page height; refresh it so the new limit isn't clamped.
        lenis?.resize();
        if (lenis) lenis.scrollTo(window.scrollY + by, { immediate: true, force: true });
        else window.scrollTo(0, window.scrollY + by);
      };
      if (firstPaint || mediaChange) compensate(1);

      const onFocusIn = (e: FocusEvent) => {
        const item = (e.target as HTMLElement).closest<HTMLElement>("[data-gallery-item]");
        if (!item || !st) return;
        // Scroll so the item sits about a gutter in from the start edge.
        // Measured against the track's own box, so its current transform cancels out.
        const box = item.getBoundingClientRect();
        const start = track.getBoundingClientRect();
        const fromStart = rtl ? start.right - box.right : box.left - start.left;
        const offset = Math.min(distance(), Math.max(0, fromStart - 48));
        const y = st.start + (distance() ? (offset / distance()) * (st.end - st.start) : 0);
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(y, { immediate: true });
        else window.scrollTo(0, y);
      };
      scope.addEventListener("focusin", onFocusIn);
      return () => {
        scope.removeEventListener("focusin", onFocusIn);
        // Resize below the breakpoint: the spacing is about to disappear.
        if (!disposing()) compensate(-1);
      };
    },
    ref,
    { desktopOnly: true, media: TALL_ENOUGH_TO_PIN },
  );

  return (
    <div ref={ref} className={cn("lg:overflow-x-auto", className)}>
      <div className={cn("lg:flex lg:w-max", trackClassName)}>{children}</div>
    </div>
  );
}
