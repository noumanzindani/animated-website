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
export function ScrubText({
  children,
  as: Tag = "p",
  className,
  from = 0.18,
}: {
  children: React.ReactNode;
  as?: ElementType;
  className?: string;
  /** Starting opacity of unread words. */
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
            { opacity: from },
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
