"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SplitText } from "@/lib/gsap";
import { useGsap } from "@/hooks/useGsap";
import { useLeaving, useSlider } from "@/hooks/useSlider";
import { Container } from "@/components/ui/Container";
import { duration, ease, FINE_POINTER } from "@/lib/animations";
import { introPlaying, onIntroReveal } from "@/lib/intro";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

export type HeroSlide = {
  image: ImageAsset;
  /** Short name in the slide bar ("Who it is for"). */
  title: string;
  /** The line under the headline while this slide shows. */
  kicker: string;
};

/** Translated control labels (client components never import the dictionaries). */
export type HeroSlideLabels = {
  label: string;
  pause: string;
  play: string;
  prev: string;
  next: string;
  show: string;
  of: string;
};

const INTERVAL = 7000;

const controlClasses =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/25 text-mist backdrop-blur-sm " +
  "transition-colors duration-(--duration-fast) hover:border-mist hover:bg-white/10";

/** Autoplay waits until the hero entrance has started (preloader lifted, or none). */
const introDone = () => !introPlaying();
const subscribeIntro = (onChange: () => void) => onIntroReveal(() => onChange());

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Full-screen hero slider (finance-site style).
 * - Full-bleed photos behind a navy scrim (darker on the text side); the
 *   active photo slowly zooms (CSS .ken-burns). Slide 1 is the LCP image
 *   (`preload`) and the only [data-intro-media].
 * - The headline (`before`, server-rendered) stays; each slide changes the
 *   line under it (`kicker`), whose words rise in on change.
 * - Floating cards (`cards`) bob gently, follow the pointer a little on
 *   desktop and lift on each change.
 * - Slide bar: numbered segments that fill over the interval and navigate,
 *   plus Pause/Previous/Next. Swipe and arrow keys follow reading direction.
 * Reduced motion: autoplay still runs (owner's decision), slides swap
 * instantly. No JS: slide 1 shows.
 * HeroMotion targets [data-hero-frame], [data-hero-drift], [data-hero-card]
 * and [data-hero-fade].
 */
export function HeroSlides({
  slides,
  labels,
  before,
  after,
  cards,
}: {
  slides: HeroSlide[];
  labels: HeroSlideLabels;
  /** Eyebrow and headline. */
  before: React.ReactNode;
  /** Buttons, badges, notice. */
  after: React.ReactNode;
  /** Floating cards on the end side (desktop). */
  cards: React.ReactNode;
}) {
  const ready = useSyncExternalStore(subscribeIntro, introDone, () => false);
  const { index, go, next, prev, paused, toggle, running, live, rootProps, swipeProps } = useSlider<HTMLDivElement>(
    slides.length,
    { interval: INTERVAL, ready },
  );
  const { leaving, clear } = useLeaving(index);
  const animate = useRef<((from: number, to: number) => void) | null>(null);

  useGsap(
    ({ gsap, scope, contextSafe }) => {
      let tl: gsap.core.Timeline | null = null;
      let split: SplitText | null = null;
      animate.current = contextSafe((from: number, to: number) => {
        tl?.progress(1).kill();
        // Forward is leftward in RTL, so the wipe and drift mirror.
        const dir = getComputedStyle(scope).direction === "rtl" ? -1 : 1;
        const layers = scope.querySelectorAll<HTMLElement>("[data-hero-slide]");
        const kickers = scope.querySelectorAll<HTMLElement>("[data-hero-kicker]");
        const incoming = layers[to];
        const outgoing = layers[from];
        split = SplitText.create(kickers[to], { type: "words,lines", mask: "lines", aria: "none" });
        tl = gsap
          .timeline({
            onComplete: () => {
              split?.revert();
              split = null;
              clear(from);
            },
          })
          .fromTo(
            incoming,
            { clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: ease.inOut, clearProps: "clipPath" },
            0,
          )
          .from(incoming.querySelectorAll("img"), { scale: 1.2, xPercent: 5 * dir, duration: duration.slow * 1.3, ease: ease.out }, 0)
          .to(outgoing.querySelectorAll("img"), { xPercent: -8 * dir, opacity: 0.4, duration: 1.3, ease: ease.inOut }, 0)
          .set(outgoing.querySelectorAll("img"), { clearProps: "transform,opacity" })
          .to(kickers[from], { opacity: 0, y: -16, duration: 0.35, ease: ease.outSoft }, 0)
          .set(kickers[from], { clearProps: "transform,opacity" })
          .from(split.words, { yPercent: 115, duration: duration.slow, ease: ease.out, stagger: 0.035 }, 0.4)
          .fromTo(
            scope.querySelectorAll("[data-hero-card] > *"),
            { y: 0 },
            { y: -18, duration: 0.5, ease: "power2.out", stagger: 0.08, yoyo: true, repeat: 1 },
            0.2,
          );
      });
      return () => {
        animate.current = null;
        split?.revert();
      };
    },
    rootProps.ref,
  );

  // Desktop: floating cards lean toward the pointer (depth via data-depth).
  useGsap(
    ({ gsap, scope }) => {
      if (!window.matchMedia(FINE_POINTER).matches) return;
      const floats = [...scope.querySelectorAll<HTMLElement>("[data-hero-card]")].map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 1, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 1, ease: "power3.out" }),
        depth: Number(el.dataset.depth ?? 20),
      }));
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        floats.forEach((f) => {
          f.x(nx * f.depth);
          f.y(ny * f.depth);
        });
      };
      scope.addEventListener("pointermove", onMove);
      return () => scope.removeEventListener("pointermove", onMove);
    },
    rootProps.ref,
    { desktopOnly: true },
  );

  useLayoutEffect(() => {
    if (leaving === null) return;
    if (animate.current) animate.current(leaving, index);
    else clear(leaving);
  }, [leaving, index, clear]);

  const count = `${labels.of} ${slides.length}`;

  return (
    <div
      {...rootProps}
      {...swipeProps}
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.label}
      className="relative flex min-h-svh flex-col"
    >
      {/* Photo layer: full bleed, behind everything. */}
      <div data-hero-frame className="absolute inset-0 -z-10 overflow-hidden">
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.title}
              data-hero-slide
              data-active={active || undefined}
              data-intro-media={i === 0 || undefined}
              aria-hidden={!active || undefined}
              className={cn("absolute inset-0", active ? "z-20" : i === leaving ? "z-10" : "invisible z-0")}
            >
              {/* Oversized drift layer for the parallax, so edges never show while it moves. */}
              <div data-hero-drift className={cn("absolute inset-x-0 -top-[6%] -bottom-[6%]", active && "ken-burns")}>
                <Image
                  src={slide.image.src}
                  alt={slide.image.alt}
                  fill
                  preload={i === 0}
                  fetchPriority={i === 0 ? undefined : "low"}
                  sizes="100vw"
                  className="object-cover"
                  style={{ objectPosition: slide.image.position }}
                />
              </div>
            </div>
          );
        })}
        {/* Scrim: dark behind the text (start side and bottom), the photo shows through at the end. */}
        <div aria-hidden className="absolute inset-0 z-30 bg-gradient-to-r from-navy/95 via-navy/60 to-transparent rtl:bg-gradient-to-l" />
        <div aria-hidden className="absolute inset-0 z-30 bg-gradient-to-t from-navy/90 via-transparent to-navy/40" />
      </div>

      <Container className="relative flex flex-1 flex-col pb-8 pt-28 sm:pt-36 lg:pt-32">
        <div className="relative z-10 lg:max-w-[56%]">
          {before}
          <div aria-live={live} className="mt-6 grid max-w-xl">
            {slides.map((slide, i) => {
              const active = i === index;
              return (
                <p
                  key={slide.title}
                  data-hero-kicker
                  data-active={active || undefined}
                  data-hero-fade={active || undefined}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} ${count}`}
                  aria-hidden={!active || undefined}
                  className={cn("[grid-area:1/1] text-lead text-mist/85 text-pretty", !active && i !== leaving && "invisible")}
                >
                  {slide.kicker}
                </p>
              );
            })}
          </div>
          {after}
        </div>

        <div aria-hidden className="pointer-events-none absolute inset-y-0 end-gutter hidden w-[34vw] items-center justify-center lg:flex xl:w-[30vw]">
          <div className="pointer-events-auto relative">{cards}</div>
        </div>

        {/* Slide bar */}
        <div data-hero-fade className="relative z-10 mt-12 flex items-end gap-5 border-t border-white/15 pt-5 text-mist lg:mt-auto">
          <div className="grid flex-1 grid-cols-3 gap-4">
            {slides.map((slide, i) => {
              const active = i === index;
              return (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => go(i)}
                  aria-current={active ? "true" : undefined}
                  className="group cursor-pointer text-start"
                >
                  {/* Name = hidden "Show slide" + the visible number and title, so what
                      speech-input users read on screen is part of the button's name. */}
                  <span className="flex items-baseline gap-3 text-sm">
                    <span className="sr-only">{labels.show} </span>
                    <span dir="ltr" className={cn("font-display transition-colors", active ? "text-lime" : "text-mist/50")}>
                      {pad(i + 1)}
                    </span>
                    <span className="sr-only sm:not-sr-only">
                      <span className={cn("truncate transition-colors", active ? "text-mist" : "text-mist/50 group-hover:text-mist/80")}>
                        {slide.title}
                      </span>
                    </span>
                  </span>
                  <span className="relative mt-3 block h-0.5 overflow-hidden rounded-full bg-white/20">
                    <span
                      key={active ? `${index}-${running}` : i}
                      className={cn(
                        "absolute inset-0 origin-left bg-lime rtl:origin-right",
                        i < index && "scale-x-100",
                        i > index && "scale-x-0",
                        active && (running ? "slider-fill animate-[slider-progress_var(--interval)_linear_both]" : "scale-x-100"),
                      )}
                      style={{ "--interval": `${INTERVAL}ms` } as React.CSSProperties}
                    />
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={toggle} aria-label={paused ? labels.play : labels.pause} className={controlClasses}>
              {paused ? <Play aria-hidden className="size-4 rtl:-scale-x-100" /> : <Pause aria-hidden className="size-4" />}
            </button>
            <button type="button" onClick={prev} aria-label={labels.prev} className={controlClasses}>
              <ChevronLeft aria-hidden className="size-4 rtl:-scale-x-100" />
            </button>
            <button type="button" onClick={next} aria-label={labels.next} className={controlClasses}>
              <ChevronRight aria-hidden className="size-4 rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
}
