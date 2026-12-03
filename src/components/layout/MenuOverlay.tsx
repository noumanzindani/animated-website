"use client";

import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DESKTOP, REDUCED_MOTION, duration, ease, stagger } from "@/lib/animations";
import { LanguageSwitch, type LanguageSwitchLabels } from "./LanguageSwitch";
import type { Locale } from "@/i18n/config";
import type { NavItem } from "@/types";
import { lockScroll } from "@/lib/scroll";

type Props = {
  open: boolean;
  onClose: () => void;
  /** The toggle button: focus returns here when the menu closes. */
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  locale: Locale;
  nav: NavItem[];
  legal: NavItem[];
  /** Accessible name of the menu's <nav>. */
  label: string;
  email: string | null;
  language: LanguageSwitchLabels;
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
export function MenuOverlay({ open, onClose, returnFocusRef, locale, nav, legal, label, email, language }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);
  const reducedRef = useRef(false);

  useGSAP(
    () => {
      // Reduced motion: no timeline at all; the effect below shows/hides instantly.
      reducedRef.current = window.matchMedia(REDUCED_MOTION).matches;
      if (reducedRef.current) return;
      tl.current = gsap
        .timeline({ paused: true })
        .set(root.current, { autoAlpha: 1 })
        .from(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: duration.overlay, ease: ease.inOut })
        .from("[data-menu-item]", { yPercent: 110, duration: duration.base, ease: ease.out, stagger: stagger.lines }, "-=0.35")
        .from("[data-menu-rule]", { scaleX: 0, transformOrigin: "left center", duration: duration.base, ease: ease.out }, "<0.1")
        .from("[data-menu-meta]", { autoAlpha: 0, y: 12, duration: duration.fast }, "-=0.5");
    },
    { scope: root },
  );

  useEffect(() => {
    const overlay = root.current;
    const timeline = tl.current;
    if (!overlay) return;
    // Reduced motion: toggle visibility directly (inline style, no animation).
    if (reducedRef.current) overlay.style.visibility = open ? "visible" : "";
    if (!open) {
      timeline?.timeScale(1.6).reverse();
      return;
    }
    if (timeline) {
      timeline.timeScale(1).play();
      // Render now, so the overlay is visible before focus moves into it.
      timeline.time(Math.max(timeline.time(), 0.001));
    }

    // The page behind must neither scroll nor receive focus while the menu covers it.
    const release = lockScroll();
    const background = Array.from(document.querySelectorAll<HTMLElement>(BACKGROUND)).filter((el) => !el.inert);
    background.forEach((el) => (el.inert = true));
    // Next frame: a touch tap can move focus to the toggle after this runs.
    const focusFrame = requestAnimationFrame(() =>
      overlay.querySelector<HTMLElement>("[data-menu-item]")?.focus({ preventScroll: true }),
    );

    const toggle = returnFocusRef.current;
    return () => {
      cancelAnimationFrame(focusFrame);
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
      {/* Scrolls on its own when six links don't fit a short phone screen. */}
      <nav aria-label={label} data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto pb-6">
        <ul className="space-y-1">
          {nav.map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <Link
                data-menu-item
                href={item.href}
                onClick={onClose}
                className="flex items-baseline gap-4 font-display text-display-md transition-colors hover:text-accent"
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
        {email && (
          <a href={`mailto:${email}`} dir="ltr" className="hover:text-foreground">
            {email}
          </a>
        )}
        <LanguageSwitch locale={locale} labels={language} onNavigate={onClose} className="hover:text-foreground" />
        {legal.map((item) => (
          <Link key={item.href} href={item.href} onClick={onClose} className="hover:text-foreground">
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
