"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { MenuOverlay } from "./MenuOverlay";
import { mainNav } from "@/data/navigation";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors",
          open ? "text-background" : "mix-blend-difference text-white",
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" onClick={close} className="text-lg font-semibold tracking-tight">
            {SITE_NAME}
          </Link>
          <nav aria-label="Primary" className="hidden gap-8 text-sm md:flex">
            {mainNav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:opacity-60">
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="text-sm font-medium md:hidden"
            aria-expanded={open}
            aria-controls="menu-overlay"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      <MenuOverlay open={open} onClose={close} />
    </>
  );
}
