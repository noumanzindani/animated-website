"use client";

import { useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { cn } from "@/lib/utils";

/**
 * Endless horizontal band. The loop itself is CSS (.marquee-track in
 * globals.css: two copies, translate -50%), so it runs before hydration and
 * stops under reduced motion. The second copy is aria-hidden.
 * On desktop, JS couples it to scroll: faster while scrolling, and it runs
 * backwards while scrolling up, easing back to its normal pace after.
 */
export function Marquee({
  children,
  className,
  seconds = 40,
}: {
  children: React.ReactNode;
  className?: string;
  /** Duration of one full loop at rest. */
  seconds?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(
    ({ gsap, scope, contextSafe }) => {
      const track = scope.querySelector<HTMLElement>(".marquee-track");
      const loop = track?.getAnimations()[0];
      if (!loop) return;
      const proxy = { rate: 1 };
      const apply = () => {
        loop.playbackRate = proxy.rate;
      };
      ScrollTrigger.create({
        trigger: scope,
        start: "top bottom",
        end: "bottom top",
        onUpdate: contextSafe((self: ScrollTrigger) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5);
          gsap.killTweensOf(proxy);
          gsap
            .timeline()
            .to(proxy, { rate: self.direction * boost, duration: 0.2, ease: "power2.out", onUpdate: apply })
            .to(proxy, { rate: self.direction, duration: 1.2, ease: "power2.out", onUpdate: apply });
        }),
      });
      return () => {
        loop.playbackRate = 1;
      };
    },
    ref,
    { desktopOnly: true },
  );

  return (
    <div ref={ref} className={cn("marquee overflow-hidden", className)}>
      <div className="marquee-track flex w-max" style={{ "--marquee-duration": `${seconds}s` } as React.CSSProperties}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div aria-hidden className="flex shrink-0 items-center">
          {children}
        </div>
      </div>
    </div>
  );
}
