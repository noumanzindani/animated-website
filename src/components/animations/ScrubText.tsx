"use client";

import { useRef, type ElementType } from "react";
import { SplitText } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { ease } from "@/lib/animations";

/**
 * Reading-paced statement: words brighten from a dim state as the passage
 * scrolls through the viewport (scrubbed, so it follows the reader both ways).
 * Words only, no masks, so inline elements (image chips) keep their layout.
 * Fragments stay exposed to assistive tech (aria: "none"): it's prose.
 * Server HTML, reduced motion and no-JS show the text at full strength.
 */
const ACCENT_FLOOR = 0.72;

export function ScrubText({
  children,
  as: Tag = "p",
  className,
  from = 0.5,
}: {
  children: React.ReactNode;
  as?: ElementType;
  className?: string;
  /**
   * Starting opacity of unread words. 0.5 keeps navy-on-mist display text at
   * 3.2:1, above the 3:1 WCAG minimum for large text: dim, never unreadable.
   */
  from?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useGsap(
    ({ gsap, scope }) => {
      SplitText.create(scope, {
        type: "words",
        aria: "none",
        autoSplit: true,
        onSplit: (self) =>
          gsap.fromTo(
            self.words,
            // Accent words (teal-ink, lighter than navy) need a higher floor
            // for the same 3:1: 0.72 gives 3.1:1 on mist.
            { opacity: (_i: number, word: Element) => (word.closest("em") ? Math.max(from, ACCENT_FLOOR) : from) },
            {
              opacity: 1,
              ease: ease.scrub,
              stagger: 0.1,
              scrollTrigger: { trigger: scope, start: "top 80%", end: "bottom 55%", scrub: true },
            },
          ),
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
