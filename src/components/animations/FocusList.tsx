"use client";

import { useRef, type ElementType } from "react";
import { useGsap } from "@/hooks/useGsap";
import { ease } from "@/lib/animations";

/**
 * Desktop reading focus for a list scrolling past a sticky companion (e.g. a
 * pinned image): each `[data-focus-item]` brightens as it reaches the middle
 * of the viewport and settles at full strength. Mobile, reduced motion and
 * no-JS render every item at full strength.
 */
export function FocusList({
  children,
  as: Tag = "ol",
  className,
}: {
  children: React.ReactNode;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGsap(
    ({ gsap, scope }) => {
      scope.querySelectorAll<HTMLElement>("[data-focus-item]").forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0.35 },
          { opacity: 1, ease: ease.scrub, scrollTrigger: { trigger: item, start: "top 85%", end: "top 50%", scrub: true } },
        );
      });
    },
    ref,
    { desktopOnly: true, entrance: true },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
