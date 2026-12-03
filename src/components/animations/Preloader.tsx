"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { duration, ease } from "@/lib/animations";
import { lockScroll, resetScroll } from "@/lib/scroll";
import { INTRO_ATTR, INTRO_STORAGE_KEY, introPlaying, revealIntro } from "@/lib/intro";
import { EMBLEM_PATHS, EMBLEM_VIEWBOX } from "@/components/ui/Logo";

/** Earliest exit (ms since navigation start), on top of the CSS intro finishing. */
const FLOOR_MS = 1250;
/** Latest exit: never hold the page longer than this waiting for assets. */
const CEILING_MS = 2500;
/** Past this, the CSS failsafe has (nearly) hidden the overlay; don't animate. */
const LATE_MS = 4000;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, Math.max(0, ms)));

/** Resolves when the above-the-fold media marked [data-intro-media] can paint. */
function criticalMediaReady(): Promise<unknown> {
  const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("[data-intro-media] img"));
  return Promise.all(
    imgs.map((img) =>
      img.complete
        ? img.decode().catch(() => {})
        : new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          }),
    ),
  );
}

/**
 * First-load intro: the emblem's three bars sweep in (CSS, so it runs from
 * first paint even before hydration), then once fonts and the hero image are
 * ready (after the CSS intro, floor 1.25s, asset ceiling 2.5s) the bars shoot forward and the curtain
 * lifts. Plays once per session; never under reduced motion or without JS
 * (see INTRO_SCRIPT in lib/intro.ts). A CSS failsafe hides it after ~4.5s if
 * the app never hydrates. Purely decorative: aria-hidden, no focusable content.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    const el = root.current;
    if (!introPlaying() || !el) {
      setDone(true);
      return;
    }
    // In dev, Strict Mode's remount resets <html> attributes set by the inline script.
    document.documentElement.setAttribute(INTRO_ATTR, "play");
    // JS has taken over: cancel the CSS failsafe, and undo any scrolling done
    // under the overlay before hydration (nothing was visible anyway).
    el.style.animation = "none";
    if (!location.hash) resetScroll();

    const release = lockScroll();
    let cancelled = false;
    let tl: gsap.core.Timeline | undefined;

    const finish = (animated: boolean) => {
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Storage unavailable (private mode etc.): the intro will just play again.
      }
      revealIntro(animated);
    };
    const cleanup = () => {
      document.documentElement.removeAttribute(INTRO_ATTR);
      release();
      setDone(true);
    };

    if (performance.now() > LATE_MS) {
      finish(false);
      cleanup();
      return;
    }

    // Floor: the CSS bar/wordmark intro (it starts at first paint, which may be
    // well after navigation start) must finish so the hand-off never jumps.
    const cssIntro = el
      .getAnimations({ subtree: true })
      .filter((a) => (a as CSSAnimation).animationName !== "preloader-progress")
      .map((a) => a.finished.catch(() => {}));
    const assets = Promise.all([document.fonts?.ready, criticalMediaReady(), wait(FLOOR_MS - performance.now())]);
    Promise.all([...cssIntro, Promise.race([assets, wait(CEILING_MS - performance.now())])]).then(() => {
      if (cancelled) return;
      const q = gsap.utils.selector(el);
      const progress = q("[data-preloader-progress]");
      // Hand the parts from their CSS intro animation to GSAP. The CSS end
      // state is the natural state, so nothing jumps.
      // The progress line may still be mid-animation and its natural state is
      // 100%, so pin its current scale before cancelling the CSS animation.
      const progressScale = new DOMMatrix(getComputedStyle(progress[0]).transform).a;
      q<HTMLElement>("[data-preloader-anim]").forEach((part) => (part.style.animation = "none"));
      gsap.set(progress, { scaleX: progressScale });

      tl = gsap
        .timeline({ onComplete: cleanup })
        .to(progress, { scaleX: 1, duration: 0.35, ease: ease.outSoft }, 0)
        .to(q("[data-logo-bar]"), { xPercent: 45, autoAlpha: 0, duration: 0.55, ease: "power3.in", stagger: 0.06 }, 0.1)
        .to(q("[data-preloader-word]"), { yPercent: -110, duration: 0.5, ease: "power3.in" }, 0.15)
        .to(progress, { autoAlpha: 0, duration: 0.3 }, 0.3)
        .add(() => finish(true), 0.62)
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: duration.overlay, ease: ease.inOut }, 0.6);
    });

    return () => {
      cancelled = true;
      tl?.kill();
      // Unmounting mid-intro (dev remount, fast refresh): leave the page usable.
      release();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      data-preloader
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex-col items-center justify-center bg-navy text-mist"
      suppressHydrationWarning
    >
      <svg viewBox={EMBLEM_VIEWBOX} className="h-auto w-28 overflow-visible sm:w-36" focusable="false" aria-hidden="true">
        <path data-logo-bar="1" data-preloader-anim className="preloader-bar [--i:0]" d={EMBLEM_PATHS.top} fill="currentColor" />
        <path data-logo-bar="2" data-preloader-anim className="preloader-bar [--i:1]" d={EMBLEM_PATHS.middle} fill="#00BFA6" />
        <path data-logo-bar="3" data-preloader-anim className="preloader-bar [--i:2]" d={EMBLEM_PATHS.bottom} fill="#A6E85B" />
      </svg>
      <span className="mt-8 block overflow-hidden">
        <span
          data-preloader-word
          data-preloader-anim
          className="preloader-word block font-display text-sm font-bold uppercase tracking-[0.4em] sm:text-base"
        >
          Fastrans
        </span>
      </span>
      <span className="absolute inset-x-gutter bottom-10 block h-px bg-mist/15">
        <span data-preloader-progress data-preloader-anim className="preloader-progress block h-full origin-left rtl:origin-right bg-teal" />
      </span>
    </div>
  );
}
