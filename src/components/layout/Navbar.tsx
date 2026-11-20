"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { MenuOverlay } from "./MenuOverlay";
import { mainNav } from "@/data/navigation";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Fixed, minimal navigation. `mix-blend-difference` with white text keeps it
 * legible over both ivory and obsidian sections without scroll listeners.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50",
          open ? "text-ivory" : "text-white mix-blend-difference",
        )}
      >
        <div className="mx-auto flex max-w-site items-center justify-between px-gutter py-6">
          <Link href="/" onClick={close} className="font-display text-2xl tracking-tight" aria-label={`${SITE_NAME}, home`}>
            {SITE_NAME}
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-10 text-sm lg:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-(--duration-base) after:ease-(--ease-out-expo) hover:after:origin-left hover:after:scale-x-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="flex items-center gap-3 text-sm lg:hidden"
            aria-expanded={open}
            aria-controls="menu-overlay"
            onClick={() => setOpen((o) => !o)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span aria-hidden className="relative block h-2.5 w-6">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-full bg-current transition-transform duration-(--duration-fast)",
                  open && "translate-y-[5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-(--duration-fast)",
                  open && "-translate-y-[4px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </header>
      <MenuOverlay open={open} onClose={close} />
    </>
  );
}
