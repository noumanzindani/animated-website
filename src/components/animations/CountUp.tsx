"use client";

import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";

/**
 * Counts a number up from zero when scrolled into view. The server renders the
 * final value, so no-JS, reduced-motion and crawlers always see the real figure.
 */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const decimals = (String(value).split(".")[1] ?? "").length;

  useGsap(
    ({ gsap, scope }) => {
      const counter = { n: 0 };
      const format = (n: number) => n.toFixed(decimals);
      scope.textContent = format(0);
      gsap.to(counter, {
        n: value,
        duration: 1.6,
        ease: "power2.out",
        // Start as soon as it enters: a figure must never sit on screen at 0.
        scrollTrigger: { trigger: scope, start: "top bottom", once: true },
        onUpdate: () => {
          scope.textContent = format(counter.n);
        },
        // Ensure the exact final value (no float drift) and restore on revert.
        onComplete: () => {
          scope.textContent = format(value);
        },
      });
      return () => {
        scope.textContent = format(value);
      };
    },
    ref,
    { entrance: true },
  );

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
