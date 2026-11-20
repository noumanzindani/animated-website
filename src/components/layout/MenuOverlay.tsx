"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { REDUCED_MOTION, duration, ease, stagger } from "@/lib/animations";
import { mainNav } from "@/data/navigation";

type Props = { open: boolean; onClose: () => void };

/** Full-screen navigation menu. Animated open/closed by a reversible timeline. */
export function MenuOverlay({ open, onClose }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia(REDUCED_MOTION).matches;
      tl.current = gsap
        .timeline({ paused: true })
        .set(root.current, { autoAlpha: 1 })
        .from(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: reduced ? 0 : duration.base, ease: ease.inOut })
        .from("[data-menu-link]", {
          yPercent: 100,
          duration: reduced ? 0 : duration.base,
          ease: ease.expo,
          stagger: stagger.base,
        }, "-=0.3");
    },
    { scope: root },
  );

  useEffect(() => {
    if (open) tl.current?.play();
    else tl.current?.reverse();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      ref={root}
      id="menu-overlay"
      inert={!open}
      className="invisible fixed inset-0 z-40 flex items-center bg-foreground px-6 text-background"
    >
      <nav aria-label="Main menu" className="mx-auto w-full max-w-6xl">
        <ul className="space-y-2">
          {mainNav.map((item) => (
            <li key={item.href} className="overflow-hidden">
              <Link
                data-menu-link
                href={item.href}
                onClick={onClose}
                className="block text-5xl font-semibold tracking-tight hover:opacity-60 sm:text-7xl"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
