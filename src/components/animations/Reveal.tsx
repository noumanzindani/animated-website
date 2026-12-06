"use client";

import { useRef, type ElementType } from "react";
import { useGsap } from "@/hooks/useGsap";
import { duration, ease, stagger as staggers, trigger } from "@/lib/animations";

type Props = {
  children: React.ReactNode;
  as?: ElementType;
  className?: string;
  /**
   * Animate direct children marked `data-reveal-item` in sequence instead of
   * the wrapper itself (lists, grids, card rows).
   */
  stagger?: boolean;
  /** Vertical travel in px. Keep small: this is an entrance, not a journey. */
  y?: number;
  delay?: number;
  onScroll?: boolean;
};

/** Fade-and-rise entrance for blocks of UI. Opacity + transform only. */
export function Reveal({ children, as: Tag = "div", className, stagger = false, y = 32, delay = 0, onScroll = true }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGsap(
    ({ gsap, scope }) => {
      const items = stagger ? scope.querySelectorAll("[data-reveal-item]") : null;
      // No marked items (e.g. arbitrary children): reveal the block as one.
      const targets = items?.length ? items : scope;
      gsap.from(targets, {
        // opacity, not autoAlpha: visibility:hidden would drop not-yet-revealed
        // content from the accessibility tree for screen-reader users reading ahead.
        opacity: 0,
        y,
        duration: duration.base,
        ease: ease.outSoft,
        stagger: stagger ? staggers.items : 0,
        delay,
        scrollTrigger: onScroll ? { trigger: scope, start: trigger.enter, once: true } : undefined,
      });
    },
    ref,
    { entrance: true },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
