"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { REDUCED_MOTION } from "@/lib/animations";

type Options = {
  /** Time each slide stays before autoplay advances, in ms. */
  interval: number;
  /** Autoplay may start (e.g. after the hero entrance). Manual controls work regardless. */
  ready?: boolean;
  /** Pause while the mouse is over the slider. Off by default: autoplay keeps running (owner's decision). */
  pauseOnHover?: boolean;
};

const noopSubscribe = () => () => {};

/**
 * State for an accessible, auto-advancing carousel (WAI-ARIA carousel pattern).
 *
 * Autoplay stops after the visitor presses Pause (sticky), while the mouse
 * is over the slider (only with `pauseOnHover`), while keyboard focus is inside it,
 * while it is off-screen, and while the tab is hidden. Each slide gets a
 * fresh timer, so a manual change restarts the countdown.
 *
 * It keeps running under prefers-reduced-motion (owner's decision,
 * 2026-12-04): slides then change without transition animations, and the
 * Pause button is always there to stop them (WCAG 2.2.2). `reduced` is
 * returned so callers can skip smooth motion.
 *
 * `hydrated` is false for server HTML and the hydration pass, so slides can
 * keep their content exposed (no aria-hidden/inert) until JS can switch them.
 */
export function useSlider<T extends HTMLElement>(count: number, { interval, ready = true, pauseOnHover = false }: Options) {
  const ref = useRef<T>(null);
  const reduced = useMediaQuery(REDUCED_MOTION);
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  const running = count > 1 && ready && !paused && !(pauseOnHover && hovered) && !focused && inView && pageVisible;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearTimeout(timer);
  }, [running, index, interval, count]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(el);
    const onVisibility = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const toggle = useCallback(() => setPaused((p) => !p), []);

  // "Forward" follows the reading direction: in RTL the next slide is to the left.
  const rtl = (el: Element) => getComputedStyle(el).direction === "rtl";

  // Swipe on touch and pen (mouse drags would fight text selection).
  const start = useRef<{ x: number; y: number } | null>(null);
  const swipeProps = {
    onPointerDown: (e: React.PointerEvent) => {
      start.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY };
    },
    onPointerUp: (e: React.PointerEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.5) {
        if (dx < 0 !== rtl(e.currentTarget)) next();
        else prev();
      }
    },
    onPointerCancel: () => {
      start.current = null;
    },
    style: { touchAction: "pan-y" } as React.CSSProperties,
  };

  const rootProps = {
    ref,
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setHovered(true),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setHovered(false),
    // Keyboard focus only (WCAG: let keyboard users read a slide). A mouse
    // click on a control also focuses it; that must not stop autoplay for good.
    onFocus: (e: React.FocusEvent) => setFocused(e.target.matches(":focus-visible")),
    onBlur: (e: React.FocusEvent) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      if (e.key === "ArrowRight" !== rtl(e.currentTarget)) next();
      else prev();
    },
  };

  return {
    index,
    go,
    next,
    prev,
    paused,
    toggle,
    running,
    reduced,
    hydrated,
    /** Announce changes only when they weren't automatic. */
    live: running ? ("off" as const) : ("polite" as const),
    rootProps,
    swipeProps,
  };
}

/**
 * Remembers the slide that was showing before the latest change, so it can
 * stay visible underneath while the new one animates in. `clear(from)` only
 * clears if nothing newer has replaced it (rapid clicks).
 */
export function useLeaving(index: number) {
  const [shown, setShown] = useState(index);
  const [leaving, setLeaving] = useState<number | null>(null);
  if (shown !== index) {
    setShown(index);
    setLeaving(shown);
  }
  const clear = useCallback((from: number) => setLeaving((l) => (l === from ? null : l)), []);
  return { leaving, clear };
}
