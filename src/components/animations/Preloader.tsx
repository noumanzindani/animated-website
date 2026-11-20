"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { REDUCED_MOTION, duration, ease } from "@/lib/animations";
import { SITE_NAME } from "@/lib/constants";

/** Full-screen intro shown once per page load, then removed from the DOM. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (window.matchMedia(REDUCED_MOTION).matches) {
        setDone(true);
        return;
      }
      const count = { value: 0 };
      gsap
        .timeline({ onComplete: () => setDone(true) })
        .to(count, {
          value: 100,
          duration: 1.4,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(count.value));
          },
        })
        .to(root.current, { yPercent: -100, duration: duration.base, ease: ease.inOut });
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-end justify-between bg-foreground p-8 text-background"
    >
      <span className="text-lg font-medium">{SITE_NAME}</span>
      <span className="font-mono text-6xl tabular-nums">
        <span ref={counter}>0</span>%
      </span>
    </div>
  );
}
