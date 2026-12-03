import { cn } from "@/lib/utils";

/**
 * Fastrans brand mark, traced from the supplied emblem as vector paths.
 * - The top bar uses `currentColor`: navy on light surfaces, mist on navy
 *   (a navy bar would vanish on the navy background).
 * - Teal and lime bars keep their brand colours on every surface.
 * - Each bar has data-logo-bar="1|2|3" so the preloader can animate them.
 * The wordmark is set in type (Sora) and reads FASTRANS. The supplied image
 * wordmark read "FASTARNS", which the client confirmed is a typo.
 */

export const EMBLEM_PATHS = {
  top: "M255 582 L680 190 Q735 136 825 136 L1345 136 L1215 258 Q1180 293 1135 293 L755 293 Q700 293 656 335 L388 582 Z",
  middle: "M214 830 L688 386 Q725 350 780 350 L1310 350 L1178 482 Q1140 520 1095 520 L810 520 Q782 520 762 540 L486 806 Q460 830 425 830 Z",
  bottom: "M557 830 L788 604 Q810 584 845 584 L1108 584 L902 788 Q860 830 812 830 Z",
} as const;

export const EMBLEM_VIEWBOX = "200 130 1150 705";

export function Emblem({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox={EMBLEM_VIEWBOX}
      className={cn("h-auto", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path data-logo-bar="1" d={EMBLEM_PATHS.top} fill="currentColor" />
      <path data-logo-bar="2" d={EMBLEM_PATHS.middle} fill="#00BFA6" />
      <path data-logo-bar="3" d={EMBLEM_PATHS.bottom} fill="#A6E85B" />
    </svg>
  );
}

/** Wordmark set in type. Uppercase, wide tracking, echoing the supplied lockup. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-brand font-bold uppercase leading-none tracking-[0.14em]", className)}>
      Fastrans
    </span>
  );
}

/** Horizontal lockup: emblem + wordmark. Accessible name via the wrapping link. */
export function Logo({ className }: { className?: string }) {
  return (
    // dir="ltr": the lockup reads emblem → wordmark in every language.
    <span dir="ltr" className={cn("inline-flex items-center gap-3", className)}>
      <Emblem className="w-9" />
      <Wordmark className="text-[1.05rem]" />
    </span>
  );
}
