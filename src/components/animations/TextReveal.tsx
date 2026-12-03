"use client";

import { useRef, type ElementType } from "react";
import { SplitText } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { duration, ease, stagger, trigger } from "@/lib/animations";

type Split = "lines" | "words" | "chars";

type Props = {
  children: React.ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
  /** Granularity of the reveal. Lines for paragraphs, words/chars for headlines. */
  split?: Split;
  /** Start on scroll into view (default) or immediately on mount (above the fold). */
  onScroll?: boolean;
  delay?: number;
};

const config: Record<Split, { type: string; stagger: number; duration: number }> = {
  lines: { type: "lines", stagger: stagger.lines, duration: duration.slow },
  words: { type: "words,lines", stagger: stagger.words, duration: duration.slow },
  chars: { type: "chars,words,lines", stagger: stagger.chars, duration: duration.base },
};

/**
 * Masked typographic reveal (GSAP SplitText). Each line is a clipping mask,
 * and its lines/words/chars rise into it. On headings SplitText adds an
 * aria-label with the original text, so screen readers hear the sentence,
 * not fragments. Put an `id` used by aria-labelledby on this element itself.
 * Use `split="chars"` only on headings. Arabic is never split into
 * characters (it would break letter joining): chars falls back to words.
 * `autoSplit` re-splits after font load and resize; the tween is recreated
 * in onSplit so it always targets the current fragments.
 */
export function TextReveal({ children, as: Tag = "p", className, id, split = "lines", onScroll = true, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  // Headings: SplitText labels the element and hides the fragments, which
  // screen readers honour (and aria-labelledby resolves to the label).
  // Elsewhere many screen readers ignore aria-label on a <p>, so leave the
  // fragments exposed instead; they are whole lines/words, so they read fine.
  const aria = typeof Tag === "string" && /^h[1-6]$/.test(Tag) ? "auto" : "none";

  useGsap(
    ({ gsap, scope }) => {
      const mode: Split = split === "chars" && scope.closest(":lang(ar)") ? "words" : split;
      const { type, stagger: each, duration: d } = config[mode];
      SplitText.create(scope, {
        type,
        mask: "lines",
        aria,
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self[mode], {
            yPercent: 115,
            duration: d,
            ease: ease.out,
            stagger: each,
            delay,
            scrollTrigger: onScroll ? { trigger: scope, start: trigger.enter, once: true } : undefined,
          }),
      });
    },
    ref,
    { entrance: true },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
