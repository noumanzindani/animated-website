"use client";

import { useRef } from "react";
import { ScrollSmoother, useGSAP } from "@/lib/gsap";
import { REDUCED_MOTION } from "@/lib/animations";

/**
 * Wraps page content in GSAP ScrollSmoother. Fixed-position UI (Navbar,
 * MenuOverlay, Preloader) must be rendered OUTSIDE this component, since
 * ScrollSmoother transforms its content.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia(REDUCED_MOTION).matches) return;
    // Killed automatically when useGSAP's context reverts on unmount.
    ScrollSmoother.create({
      wrapper: wrapper.current!,
      content: content.current!,
      smooth: 1.1,
      effects: true, // enables data-speed / data-lag attributes
    });
  });

  return (
    <div ref={wrapper} id="smooth-wrapper">
      <div ref={content} id="smooth-content" className="flex min-h-screen flex-col">
        {children}
      </div>
    </div>
  );
}
