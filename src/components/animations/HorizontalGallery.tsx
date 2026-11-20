"use client";

import { useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { ease } from "@/lib/animations";
import { getLenis } from "@/lib/scroll";
import { cn } from "@/lib/utils";

/**
 * Desktop horizontal gallery: the section pins and vertical scrolling moves
 * the track sideways.
 *
 * Without it (below desktop width, reduced motion, no JS) the track is a
 * native horizontal scroll container at desktop sizes and stacks naturally
 * below, so every card is always reachable.
 *
 * Keyboard: when a card receives focus, the page scrolls to the point where
 * that card is in view, instead of the browser scrolling the (clipped) track.
 *
 * Pins the closest <section>. Children are the track items; mark each
 * focusable item `data-gallery-item`.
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
    ({ gsap, scope }) => {
      const track = scope.firstElementChild as HTMLElement;
      const pinTarget = (scope.closest("section") ?? scope) as HTMLElement;
      // clip, not hidden: a hidden box still scrolls itself to a focused
      // child, which would stack on top of the transform.
      gsap.set(scope, { overflowX: "clip" });

      const distance = () => Math.max(0, track.scrollWidth - scope.clientWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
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

      const onFocusIn = (e: FocusEvent) => {
        const item = (e.target as HTMLElement).closest<HTMLElement>("[data-gallery-item]");
        if (!item || !st) return;
        // Scroll so the item sits about a gutter in from the left edge.
        const offset = Math.min(distance(), Math.max(0, item.offsetLeft - 48));
        const y = st.start + (distance() ? (offset / distance()) * (st.end - st.start) : 0);
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(y, { immediate: true });
        else window.scrollTo(0, y);
      };
      scope.addEventListener("focusin", onFocusIn);
      return () => scope.removeEventListener("focusin", onFocusIn);
    },
    ref,
    { desktopOnly: true },
  );

  return (
    <div ref={ref} className={cn("lg:overflow-x-auto", className)}>
      <div className={cn("lg:flex lg:w-max", trackClassName)}>{children}</div>
    </div>
  );
}
