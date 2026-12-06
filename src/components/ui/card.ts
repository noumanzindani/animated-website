import { cn } from "@/lib/utils";

/**
 * Shell of a CardSlider card (<li data-card>): snap point, rounded frame,
 * lift on hover. Widths leave the next card peeking in at every size
 * (about 1.2 cards on phones, 1.7 from `sm`, 2.4 from `lg`), so even a
 * three-card set always has somewhere to slide.
 */
export const cardClasses = cn(
  "group relative shrink-0 snap-start overflow-hidden rounded-media",
  "w-[82%] sm:w-[58%] lg:w-[40%] xl:w-[38%]",
  "transition-transform duration-(--duration-base) ease-(--ease-out-expo) hover:-translate-y-1.5",
);

/** Photo inside a card: zooms slowly on hover. Put on next/image with `fill`. */
export const cardImageClasses =
  "object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-[1.06]";
