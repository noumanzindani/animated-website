"use client";

import { useRef, type ElementType } from "react";
import { SplitText } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { duration, ease, stagger } from "@/lib/animations";

type Props = {
  children: React.ReactNode;
  as?: ElementType;
  className?: string;
  /** Animate when scrolled into view (default) or immediately on mount. */
  onScroll?: boolean;
  delay?: number;
};

/** Masked line-by-line reveal using GSAP SplitText. */
export function TextReveal({ children, as: Tag = "p", className, onScroll = true, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGsap(({ gsap }) => {
    SplitText.create(ref.current!, {
      type: "lines",
      mask: "lines",
      autoSplit: true, // re-split after fonts load and on resize
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: duration.slow,
          ease: ease.out,
          stagger: stagger.lines,
          delay,
          scrollTrigger: onScroll ? { trigger: ref.current, start: "top 85%", once: true } : undefined,
        }),
    });
  }, ref);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
