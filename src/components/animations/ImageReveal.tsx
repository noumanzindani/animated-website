"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";
import { duration, ease } from "@/lib/animations";
import { cn } from "@/lib/utils";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
};

/**
 * Clip-path wipe plus scale-down when scrolled into view. Without `src`,
 * renders a neutral placeholder block so layouts work before real images exist.
 */
export function ImageReveal({ src, alt, className, sizes = "(min-width: 768px) 50vw, 100vw" }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGsap(({ gsap }) => {
    gsap
      .timeline({ scrollTrigger: { trigger: root.current, start: "top 80%", once: true } })
      .from(root.current, { clipPath: "inset(100% 0% 0% 0%)", duration: duration.slow, ease: ease.inOut })
      .from("[data-reveal-media]", { scale: 1.25, duration: duration.slow * 1.4, ease: ease.out }, 0);
  }, root);

  return (
    <div ref={root} className={cn("relative overflow-hidden", className)}>
      {src ? (
        <Image data-reveal-media src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <div
          data-reveal-media
          role="img"
          aria-label={alt}
          className="absolute inset-0 bg-gradient-to-br from-zinc-200 to-zinc-400 dark:from-zinc-800 dark:to-zinc-600"
        />
      )}
    </div>
  );
}
