import Image from "next/image";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Pill-shaped image set inline within display type (editorial device).
 * Sized in `em`, so it scales with the surrounding headline.
 */
export function InlineImage({ image, className }: { image: ImageAsset; className?: string }) {
  return (
    <span
      className={cn(
        "relative mx-[0.12em] inline-block h-[0.78em] w-[1.9em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline",
        className,
      )}
    >
      <Image src={image.src} alt={image.alt} fill sizes="12rem" className="object-cover" />
    </span>
  );
}
