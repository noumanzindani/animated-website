"use client";

import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";
import { FINE_POINTER } from "@/lib/animations";

/**
 * Magnetic hover: the wrapped control drifts toward the pointer and springs
 * back on leave. Wraps any button/link, so the child keeps its own semantics
 * and styling. Active only with a fine pointer (mouse/trackpad) and without
 * reduced motion. Touch devices get a normal button.
 */
export function MagneticButton({
  children,
  strength = 0.3,
  className,
}: {
  children: React.ReactNode;
  /** Fraction of the pointer offset to follow (0..1). */
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGsap(
    ({ gsap, scope }) => {
      if (!window.matchMedia(FINE_POINTER).matches) return;
      const xTo = gsap.quickTo(scope, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(scope, "y", { duration: 0.5, ease: "power3.out" });

      const onMove = (e: PointerEvent) => {
        const r = scope.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength);
        yTo((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const onLeave = () => gsap.to(scope, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)" });

      scope.addEventListener("pointermove", onMove);
      scope.addEventListener("pointerleave", onLeave);
      return () => {
        scope.removeEventListener("pointermove", onMove);
        scope.removeEventListener("pointerleave", onLeave);
      };
    },
    ref,
  );

  return (
    <span ref={ref} className={className ?? "inline-block will-change-transform"}>
      {children}
    </span>
  );
}
