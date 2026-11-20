"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DESKTOP, REDUCED_MOTION, duration, ease, stagger } from "@/lib/animations";
import { legalNav, mainNav } from "@/data/navigation";
import { CONTACT_EMAIL } from "@/lib/constants";
import { lockScroll } from "@/lib/scroll";

type Props = {
  open: boolean;
  onClose: () => void;
  /** The toggle button: focus returns here when the menu closes. */
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

/** Everything outside the header and overlay is made inert while the menu is open. */
const BACKGROUND = "body > *:not(header):not(#menu-overlay):not(script):not(next-route-announcer)";

/**
 * Full-screen mobile/tablet menu.
 * - Reversible timeline (curtain, then staggered links); closes a little faster than it opens.
 * - Focus moves to the first link on open and back to the toggle on close;
 *   the page behind is inert and scroll-locked. Escape closes.
 * - Closes itself if the viewport grows to the desktop layout (where the toggle is hidden).
 */
export function MenuOverlay({ open, onClose, returnFocusRef }: Props) {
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
        .from("[data-menu-rule]", { scaleX: 0, transformOrigin: "left center", duration: reduced ? 0 : duration.base, ease: ease.out }, "<0.1")
        .from("[data-menu-meta]", { autoAlpha: 0, y: 12, duration: reduced ? 0 : duration.fast }, "-=0.5");
    },
    { scope: root },
  );

  useEffect(() => {
    const overlay = root.current;
    if (!open || !overlay) {
      tl.current?.timeScale(1.6).reverse();
      return;
    }
    const timeline = tl.current;
    if (timeline) {
      timeline.timeScale(1).play();
      // Render now, so the overlay is visible before focus moves into it.
      timeline.time(Math.max(timeline.time(), 0.001));
    }

    // The page behind must neither scroll nor receive focus while the menu covers it.
    const release = lockScroll();
    const background = Array.from(document.querySelectorAll<HTMLElement>(BACKGROUND)).filter((el) => !el.inert);
    background.forEach((el) => (el.inert = true));
    overlay.querySelector<HTMLElement>("[data-menu-item]")?.focus({ preventScroll: true });

    const toggle = returnFocusRef.current;
    return () => {
      release();
      background.forEach((el) => (el.inert = false));
      // Return focus to the toggle if it was inside the menu (or got dropped to <body>).
      if (overlay.contains(document.activeElement) || document.activeElement === document.body) {
        toggle?.focus({ preventScroll: true });
      }
    };
  }, [open, returnFocusRef]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const desktop = window.matchMedia(DESKTOP);
    const onResize = () => desktop.matches && onClose();
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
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
                className="flex items-baseline gap-4 font-display text-display-lg transition-colors hover:text-accent"
              >
                <span className="text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div data-menu-rule aria-hidden className="h-px bg-line" />
      <div data-menu-meta className="flex flex-wrap items-end justify-between gap-6 pt-6 text-sm text-subtle">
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
