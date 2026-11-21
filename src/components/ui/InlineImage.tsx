import Image from "next/image";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Pill-shaped image set inline within display type (editorial device).
 * Sized in `em`, so it scales with the surrounding headline (1.9em of
 * display-lg: about 72px wide on phones, at most 175px), hence `sizes`.
 */
export function InlineImage({ image, className }: { image: ImageAsset; className?: string }) {
  return (
    <span
      className={cn(
        "relative mx-[0.12em] inline-block h-[0.78em] w-[1.9em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline",
        className,
      )}
    >
      <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 11rem, 5rem" className="object-cover" />
    </span>
  );
}
