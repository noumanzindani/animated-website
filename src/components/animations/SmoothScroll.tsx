"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { REDUCED_MOTION } from "@/lib/animations";
import { getLenis, resetScroll, setLenis } from "@/lib/scroll";
import { trackPathname } from "@/lib/intro";

/**
 * Lenis smooth scrolling, synced to GSAP:
 * - Lenis is driven by gsap.ticker (one RAF loop for everything).
 * - Every Lenis scroll updates ScrollTrigger.
 * - Native scroll is untouched: no transformed wrapper, so position: fixed,
 *   position: sticky and ScrollTrigger pinning behave normally.
 * - Disabled entirely under prefers-reduced-motion (plain native scroll).
 * - Touch devices keep native scrolling (syncTouch off by default).
 * Renders nothing.
 */
export function SmoothScroll() {
  useEffect(() => {
    // Fonts change line breaks and section heights, so re-measure triggers once they load.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    if (window.matchMedia(REDUCED_MOTION).matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      anchors: true, // same-page #links; the offset is each target's scroll-margin-top (globals.css)
      stopInertiaOnNavigate: true,
    });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // usePathname is URL data: keep it inside Suspense so it never blocks the
  // route's static App Shell (Partial Prefetching).
  return (
    <Suspense fallback={null}>
      <RouteScrollSync />
    </Suspense>
  );
}

/** The visible element a #hash points at (hidden Activity copies of earlier pages may share ids). */
function hashTarget(): HTMLElement | null {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return null;
  return [...document.querySelectorAll<HTMLElement>(`[id="${CSS.escape(id)}"]`)].find((el) => el.getClientRects().length) ?? null;
}

/**
 * On every route change: jump to top (or to the #section the link named)
 * and re-measure ScrollTriggers. Not on the first mount: a reload must keep
 * the browser's restored scroll position.
 */
function RouteScrollSync() {
  const pathname = usePathname();
  const previous = useRef<string | null>(null);
  useEffect(() => {
    trackPathname(pathname);
    const changed = previous.current !== null && previous.current !== pathname;
    previous.current = pathname;
    const lenis = getLenis();
    if (changed && lenis) {
      const target = hashTarget();
      // Lenis subtracts the target's scroll-margin-top, which clears the floating nav.
      if (target) lenis.scrollTo(target, { immediate: true, force: true });
      else resetScroll();
    }
    // Wait a frame so the new page's layout exists before measuring.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);
  return null;
}
