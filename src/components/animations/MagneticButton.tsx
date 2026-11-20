"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { REDUCED_MOTION } from "@/lib/animations";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  href?: string;
  className?: string;
  /** 0..1, fraction of the pointer offset the button follows. */
  strength?: number;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

/** Button or link that drifts toward the pointer and springs back on leave. */
export function MagneticButton({ children, href, className, strength = 0.35, ...buttonProps }: Props) {
  const ref = useRef<HTMLElement>(null);
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useMediaQuery(REDUCED_MOTION);
  const enabled = finePointer && !reduced;

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!enabled || !el) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength,
      duration: 0.4,
      ease: "power3.out",
    });
  };
  const onLeave = () => {
    if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  };

  const classes = cn(
    "inline-flex h-14 items-center justify-center rounded-full bg-foreground px-8 font-medium text-background",
    className,
  );

  if (href) {
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        {children}
      </Link>
    );
  }
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
