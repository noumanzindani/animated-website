"use client";

import { useRef } from "react";
import { useGsap } from "@/hooks/useGsap";
import { FINE_POINTER } from "@/lib/animations";

/** Interactive targets the follower reacts to. */
const INTERACTIVE = "a, button, [role=button], input, select, textarea, label, summary";

/**
 * Cursor follower: a soft teal ring that trails the pointer, grows over
 * interactive elements and shows a label over `[data-cursor="Label"]`.
 * Decorative only: the native cursor stays visible, it never intercepts
 * pointer events, and it is skipped for touch, coarse pointers and reduced
 * motion. Its own view-transition name keeps it out of page snapshots.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(
    ({ gsap, scope }) => {
      if (!window.matchMedia(FINE_POINTER).matches) return;
      const ring = scope.querySelector<HTMLElement>("[data-cursor-ring]")!;
      const label = scope.querySelector<HTMLElement>("[data-cursor-label]")!;
      const xTo = gsap.quickTo(scope, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(scope, "y", { duration: 0.45, ease: "power3.out" });
      let shown = false;
      let mode = "";

      const setMode = (next: string, text = "") => {
        if (next === mode) return;
        mode = next;
        label.textContent = text;
        gsap.to(ring, {
          scale: next === "label" ? 2.6 : next === "hover" ? 1.6 : 1,
          backgroundColor: next === "label" ? "rgb(0 191 166 / 0.92)" : "rgb(0 191 166 / 0)",
          duration: 0.35,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(label, { autoAlpha: next === "label" ? 1 : 0, duration: 0.2, overwrite: "auto" });
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        if (!shown) {
          gsap.set(scope, { x: e.clientX, y: e.clientY });
          gsap.to(scope, { autoAlpha: 1, duration: 0.3 });
          shown = true;
        }
        xTo(e.clientX);
        yTo(e.clientY);
        const target = e.target instanceof Element ? e.target : null;
        const labelled = target?.closest<HTMLElement>("[data-cursor]");
        if (labelled) setMode("label", labelled.dataset.cursor);
        else if (target?.closest(INTERACTIVE)) setMode("hover");
        else setMode("");
      };
      const onLeave = () => {
        shown = false;
        gsap.to(scope, { autoAlpha: 0, duration: 0.3 });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    },
    ref,
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none invisible fixed left-0 top-0 z-[90] opacity-0"
      style={{ viewTransitionName: "site-cursor" }}
    >
      <div
        data-cursor-ring
        className="-ml-5 -mt-5 grid size-10 place-items-center rounded-full border border-teal/70"
      >
        <span data-cursor-label className="invisible text-[0.3rem] font-semibold uppercase tracking-[0.14em] text-navy opacity-0" />
      </div>
    </div>
  );
}
