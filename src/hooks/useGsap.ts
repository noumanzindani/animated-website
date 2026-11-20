"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { REDUCED_MOTION } from "@/lib/animations";

/**
 * useGSAP scoped to a container, skipped entirely when the user prefers
 * reduced motion. Animations and ScrollTriggers are reverted on unmount.
 */
export function useGsap(
  callback: (ctx: { gsap: typeof gsap }) => void,
  scope: RefObject<HTMLElement | null>,
  dependencies: unknown[] = [],
) {
  useGSAP(
    () => {
      if (window.matchMedia(REDUCED_MOTION).matches) return;
      callback({ gsap });
    },
    { scope, dependencies },
  );
}
