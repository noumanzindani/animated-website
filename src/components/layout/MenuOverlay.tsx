"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { REDUCED_MOTION, duration, ease, stagger } from "@/lib/animations";
import { legalNav, mainNav } from "@/data/navigation";
import { CONTACT_EMAIL } from "@/lib/constants";
import { lockScroll } from "@/lib/scroll";

type Props = { open: boolean; onClose: () => void };

/** Full-screen mobile/tablet menu. Reversible timeline; Escape closes. */
export function MenuOverlay({ open, onClose }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia(REDUCED_MOTION).matches;
      const d = reduced ? 0 : duration.overlay;
      tl.current = gsap
        .timeline({ paused: true })
        .set(root.current, { autoAlpha: 1 })
        .from(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: d, ease: ease.inOut })
        .from("[data-menu-item]", { yPercent: 110, duration: reduced ? 0 : duration.base, ease: ease.out, stagger: stagger.lines }, "-=0.35")
        .from("[data-menu-meta]", { autoAlpha: 0, duration: reduced ? 0 : duration.fast }, "-=0.4");
    },
    { scope: root },
  );

  useEffect(() => {
    if (open) tl.current?.play();
    else tl.current?.reverse();
    // The page behind must not scroll while the menu covers it.
    lockScroll(open);
    return () => lockScroll(false);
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
      data-theme="dark"
      inert={!open}
      className="invisible fixed inset-0 z-40 flex flex-col bg-background px-gutter pb-10 pt-32 text-foreground"
    >
      <nav aria-label="Main menu" className="flex-1">
        <ul className="space-y-1">
          {mainNav.map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <Link
                data-menu-item
                href={item.href}
                onClick={onClose}
                className="flex items-baseline gap-4 font-display text-display-lg hover:text-accent"
              >
                <span className="text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div data-menu-meta className="flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6 text-sm text-subtle">
        <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground">
          {CONTACT_EMAIL}
        </a>
        {legalNav.map((item) => (
          <Link key={item.href} href={item.href} onClick={onClose} className="hover:text-foreground">
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
