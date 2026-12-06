"use client";

import { ArrowUp } from "lucide-react";
import { getLenis } from "@/lib/scroll";
import { REDUCED_MOTION } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * Returns to the top of the page and moves focus to the visible main
 * landmark (Cache Components can keep hidden copies, as in SkipLink), so
 * keyboard users continue from the start of the content, not the footer.
 * `label` comes from the dictionary (client components don't import it).
 */
export function BackToTop({ label, className }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const main = [...document.querySelectorAll<HTMLElement>("main#main")].find((m) => m.getClientRects().length);
        main?.focus({ preventScroll: true });
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { duration: 1.4 });
        else window.scrollTo({ top: 0, behavior: window.matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth" });
      }}
      className={cn(
        "group inline-flex min-h-6 cursor-pointer items-center gap-2 text-subtle transition-colors hover:text-foreground",
        className,
      )}
    >
      {label}
      <span className="grid size-8 place-items-center overflow-hidden rounded-full border border-line transition-colors group-hover:border-foreground">
        <ArrowUp aria-hidden className="size-3.5 transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}
