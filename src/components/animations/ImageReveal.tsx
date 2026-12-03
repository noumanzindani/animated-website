"use client";

import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";
import { duration, ease, trigger } from "@/lib/animations";
import { cn } from "@/lib/utils";

type Direction = "up" | "left" | "right";

const masks: Record<Direction, string> = {
  up: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/** "left"/"right" are reading-direction relative: mirrored on right-to-left pages. */
function logical(direction: Direction, el: Element): Direction {
  if (direction === "up" || getComputedStyle(el).direction !== "rtl") return direction;
  return direction === "left" ? "right" : "left";
}

/**
 * Mask reveal for media. Wraps server-rendered content (usually next/image):
 * the frame wipes open with clip-path while the media inside settles from
 * a slight zoom. Put the sizing/aspect classes on this wrapper.
 */
export function ImageReveal({
  children,
  className,
  direction = "up",
  onScroll = true,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  onScroll?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(
    ({ gsap, scope }) => {
      const media = scope.querySelectorAll("img, video, [data-media]");
      gsap
        .timeline({
          delay,
          scrollTrigger: onScroll ? { trigger: scope, start: trigger.media, once: true } : undefined,
        })
        .from(scope, { clipPath: masks[logical(direction, scope)], duration: duration.slow, ease: ease.inOut })
        .from(media, { scale: 1.18, duration: duration.slow * 1.5, ease: ease.out }, 0);
    },
    ref,
    { entrance: true },
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      {children}
    </div>
  );
}
