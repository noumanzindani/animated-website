"use client";

import { useRef } from "react";
import { ScrollSmoother, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { duration, ease } from "@/lib/animations";

/**
 * Enter animation for each route. Rendered from app/template.tsx, which
 * remounts on every navigation, so this runs once per page view.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  // ScrollSmoother keeps its own scroll position across client navigations,
  // so jump to the top and re-measure triggers for the new page's height.
  // Runs regardless of reduced-motion (the smoother may simply not exist).
  useGSAP(() => {
    ScrollSmoother.get()?.scrollTop(0);
    ScrollTrigger.refresh();
  });

  useGsap(({ gsap }) => {
    gsap.from(root.current, { autoAlpha: 0, y: 24, duration: duration.base, ease: ease.out });
  }, root);

  return (
    <div ref={root} className="flex flex-1 flex-col">
      {children}
    </div>
  );
}
