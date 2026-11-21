"use client";

import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";
import { ease } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked drift for imagery (desktop only; mobile and reduced motion
 * stay static). The inner layer is oversized by `speed` so its edges never
 * show while it moves. Wrap media whose frame has overflow-hidden.
 */
export function Parallax({
  children,
  className,
  speed = 12,
}: {
  children: React.ReactNode;
  className?: string;
  /** Total travel as a percentage of the element height. 8 to 15 reads as subtle. */
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(
    ({ gsap, scope }) => {
      gsap.fromTo(
        scope.firstElementChild,
        { yPercent: -speed / 2 },
        {
          yPercent: speed / 2,
          ease: ease.scrub,
          scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    ref,
    { desktopOnly: true },
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-x-0" style={{ top: `-${speed / 2}%`, bottom: `-${speed / 2}%` }}>
        {children}
      </div>
    </div>
  );
}
