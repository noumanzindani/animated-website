"use client";

import { getLenis } from "@/lib/scroll";

/**
 * "Skip to content". A plain #main link isn't enough here:
 * - Lenis intercepts in-page anchor clicks (no native fragment navigation),
 *   so focus would stay at the top of the page;
 * - Cache Components keeps earlier pages mounted but hidden, so there can be
 *   several main#main elements; the visible one is the target.
 * Without JS it still works as a normal fragment link.
 */
export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      onClick={(e) => {
        const main = [...document.querySelectorAll<HTMLElement>("main#main")].find((m) => m.getClientRects().length);
        if (!main) return;
        e.preventDefault();
        main.focus({ preventScroll: true });
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(main, { immediate: true });
        else main.scrollIntoView();
      }}
      className="fixed start-4 top-4 z-[200] -translate-y-24 rounded-full bg-navy px-5 py-3 text-sm text-mist focus-visible:translate-y-0"
    >
      {label}
    </a>
  );
}
