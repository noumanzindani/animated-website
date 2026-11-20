"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { MenuOverlay } from "./MenuOverlay";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/data/navigation";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Floating navigation pill. Its own mist surface keeps the full-colour logo
 * and navy text legible over every section (light or navy) without blend
 * modes, which would distort the brand colours.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      {/* Named view transition: the nav stays anchored while pages wipe beneath it. */}
      <header className="fixed inset-x-0 top-0 z-50 px-gutter pt-4" style={{ viewTransitionName: "site-header" }}>
        <div
          className={cn(
            "mx-auto flex max-w-site items-center justify-between rounded-full py-2.5 pl-5 pr-2.5 transition-colors duration-(--duration-fast)",
            open
              ? "bg-transparent text-mist"
              : "bg-mist/95 text-navy shadow-[0_8px_30px_-12px_rgb(16_29_54/0.25)] ring-1 ring-navy/10 backdrop-blur-md",
          )}
        >
          <Link href="/" onClick={close} aria-label={`${SITE_NAME}, home`}>
            <Logo />
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium lg:flex">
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
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-mist transition-colors hover:bg-teal-ink sm:inline-flex"
            >
              Get early access
            </Link>
            <button
              type="button"
              className="flex h-10 items-center gap-3 rounded-full px-3 text-sm font-medium lg:hidden"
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
        </div>
      </header>
      <MenuOverlay open={open} onClose={close} />
    </>
  );
}
