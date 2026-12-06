"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useGsap } from "@/hooks/useGsap";
import { useSlider } from "@/hooks/useSlider";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { duration, ease, stagger, trigger } from "@/lib/animations";
import type { HeroSlideLabels } from "@/components/animations/HeroSlides";

const pad = (n: number) => String(n).padStart(2, "0");

const buttonClasses =
  "grid size-12 cursor-pointer place-items-center rounded-full border border-subtle text-foreground " +
  "transition-colors duration-(--duration-fast) hover:border-foreground hover:bg-foreground hover:text-background";

/**
 * Horizontal card carousel. The track is a native scroller with scroll-snap,
 * so it swipes natively on touch, flips with RTL and works without JS (the
 * controls are hidden then). Children are the cards: <li data-card>.
 * - Autoplay moves one card ahead every `interval` and wraps to the start;
 *   it pauses for keyboard focus, off-screen, hidden tab and the Pause button, and
 *   keeps running under reduced motion, jumping instead of gliding (useSlider).
 * - Counter and progress bar follow the scroll position, however it moved.
 * - Cards rise in sequence as the slider scrolls into view.
 * Lenis leaves horizontal gestures on the track alone (data-lenis-prevent-horizontal).
 */
export function CardSlider({
  children,
  count,
  label,
  labels,
  interval = 5000,
  className,
}: {
  children: React.ReactNode;
  count: number;
  /** Accessible name of the carousel (usually the section title). */
  label: string;
  labels: HeroSlideLabels;
  interval?: number;
  className?: string;
}) {
  const wrapper = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const { index, next, prev, paused, toggle, running, reduced, rootProps } = useSlider<HTMLDivElement>(count, { interval });
  const [position, setPosition] = useState({ active: 0, progress: 0 });
  const previous = useRef(index);

  // Each index change (autoplay, buttons, arrow keys) moves the track one card
  // in that direction; at either end it wraps.
  useEffect(() => {
    const el = track.current;
    const from = previous.current;
    previous.current = index;
    if (!el || from === index) return;
    const back = (index - from + count) % count === count - 1;
    const rtl = getComputedStyle(el).direction === "rtl";
    const cards = el.querySelectorAll<HTMLElement>("[data-card]");
    const max = el.scrollWidth - el.clientWidth;
    const scrolled = Math.abs(el.scrollLeft);
    const behavior: ScrollBehavior = reduced ? "auto" : "smooth";
    const atEnd = scrolled >= max - 2;
    const atStart = scrolled <= 2;
    if (!back && atEnd) return el.scrollTo({ left: 0, behavior });
    if (back && atStart) return el.scrollTo({ left: rtl ? -max : max, behavior });
    const step = cards.length > 1 ? Math.abs(cards[1].offsetLeft - cards[0].offsetLeft) : el.clientWidth;
    el.scrollBy({ left: (back ? -step : step) * (rtl ? -1 : 1), behavior });
  }, [index, count, reduced]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const cards = el.querySelectorAll<HTMLElement>("[data-card]");
      const step = cards.length > 1 ? Math.abs(cards[1].offsetLeft - cards[0].offsetLeft) : el.clientWidth;
      const max = el.scrollWidth - el.clientWidth;
      const scrolled = Math.abs(el.scrollLeft);
      const active = max > 2 && scrolled >= max - 2 ? count - 1 : Math.round(scrolled / step);
      setPosition({ active: Math.min(active, count - 1), progress: max > 0 ? scrolled / max : 1 });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  useGsap(
    ({ gsap, scope }) => {
      // Sideways, from the reading direction's far side: the scroller clips
      // vertically, so a rise would cut the cards off while they move.
      const dir = getComputedStyle(scope).direction === "rtl" ? -1 : 1;
      gsap.from(scope.querySelectorAll("[data-card]"), {
        x: 90 * dir,
        opacity: 0,
        duration: duration.slow,
        ease: ease.out,
        stagger: stagger.items,
        scrollTrigger: { trigger: scope, start: trigger.enter, once: true },
      });
      gsap.from(scope.querySelectorAll("[data-card-controls]"), {
        opacity: 0,
        y: 16,
        duration: duration.base,
        ease: ease.outSoft,
        delay: 0.3,
        scrollTrigger: { trigger: scope, start: trigger.enter, once: true },
      });
    },
    wrapper,
    { entrance: true },
  );

  return (
    <div ref={wrapper} className={className}>
      <div {...rootProps} role="group" aria-roledescription="carousel" aria-label={label}>
        <ul
          ref={track}
          data-lenis-prevent-horizontal
          // Focusable so keyboard users can scroll cards that hold no links.
          tabIndex={0}
          className="card-track -mx-1 flex snap-x snap-mandatory scroll-px-1 gap-5 overflow-x-auto rounded-media px-1 pt-2 pb-4 outline-offset-4"
        >
          {children}
        </ul>

        <div
          data-card-controls
          className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 [@media(scripting:none)]:hidden"
        >
          <p className="flex items-baseline gap-2 font-display text-display-sm tabular-nums" dir="ltr">
            {pad(position.active + 1)}
            <span className="text-base text-subtle">/ {pad(count)}</span>
          </p>
          <div aria-hidden className="relative h-0.5 min-w-32 flex-1 overflow-hidden rounded-full bg-line">
            <span
              className="absolute inset-y-0 start-0 w-full origin-left rounded-full bg-highlight transition-transform duration-(--duration-base) ease-(--ease-out-expo) rtl:origin-right"
              style={{ transform: `scaleX(${Math.max(position.progress, 1 / count)})` }}
            />
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={toggle} aria-label={paused ? labels.play : labels.pause} className={buttonClasses}>
              {paused ? <Play aria-hidden className="size-4 rtl:-scale-x-100" /> : <Pause aria-hidden className="size-4" />}
            </button>
            <MagneticButton>
              <button type="button" onClick={prev} aria-label={labels.prev} className={buttonClasses}>
                <ArrowLeft aria-hidden className="size-4 rtl:-scale-x-100" />
              </button>
            </MagneticButton>
            <MagneticButton>
              <button type="button" onClick={next} aria-label={labels.next} className={buttonClasses}>
                <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
              </button>
            </MagneticButton>
          </div>
          {/* The visible state for screen readers, polite only when not autoplaying. */}
          <p className="sr-only" aria-live={running ? "off" : "polite"}>
            {position.active + 1} {labels.of} {count}
          </p>
        </div>
      </div>
    </div>
  );
}
