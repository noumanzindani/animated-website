"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { MenuOverlay } from "./MenuOverlay";
import { Logo } from "@/components/ui/Logo";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { useGsap } from "@/hooks/useGsap";
import { ScrollTrigger } from "@/lib/gsap";
import { duration, ease } from "@/lib/animations";
import { introPlaying, onIntroReveal } from "@/lib/intro";
import { LanguageSwitch, type LanguageSwitchLabels } from "./LanguageSwitch";
import { localePath, type Locale } from "@/i18n/config";
import type { NavItem } from "@/types";
import type { MainNavItem } from "@/data/navigation";
import { cn } from "@/lib/utils";

/** Past this scroll offset the bar may tuck away while scrolling down. */
const HIDE_AFTER = 160;

/**
 * Floating navigation pill. Its own mist surface keeps the full-colour logo
 * and navy text legible over every section (light or navy) without blend
 * modes, which would distort the brand colours.
 *
 * Motion (skipped under reduced motion):
 * - Drops in as the preloader lifts (first visit only).
 * - Tucks away while scrolling down, returns on any scroll up. It always
 *   stays visible near the top, while the menu is open, and whenever
 *   keyboard focus is inside it, so keyboard users never tab into a hidden bar.
 */
export type NavbarLabels = {
  homeLabel: string;
  primaryNav: string;
  mainMenu: string;
  menu: string;
  close: string;
  /** Primary button: "Tell me when it opens" before launch, "Get the app" after. */
  primary: { label: string; href: string };
  language: LanguageSwitchLabels;
};

/** Labels and links arrive translated from the server (SiteDocument), so no dictionary ships to the browser. */
export function Navbar({
  locale,
  nav,
  legal,
  labels,
  email,
}: {
  locale: Locale;
  nav: MainNavItem[];
  legal: NavItem[];
  labels: NavbarLabels;
  /** Support email, once it is a confirmed fact (src/data/facts.ts). */
  email: string | null;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useGsap(
    ({ gsap, scope, contextSafe }) => {
      const bar = scope.firstElementChild as HTMLElement;

      // Entrance, timed to the preloader's exit.
      let offIntro: (() => void) | undefined;
      if (introPlaying()) {
        offIntro = onIntroReveal(
          contextSafe((animated: boolean) => {
            if (animated) gsap.from(bar, { yPercent: -160, duration: duration.slow, ease: ease.out, delay: 0.35 });
          }),
        );
      }

      // Hide on scroll down / show on scroll up.
      let hidden = false;
      const setHidden = (next: boolean) => {
        if (next === hidden) return;
        hidden = next;
        gsap.to(scope, { yPercent: next ? -140 : 0, duration: next ? 0.45 : 0.6, ease: next ? "power3.in" : ease.out, overwrite: true });
      };
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          // Keyboard focus only: a mouse click on a nav link also leaves focus
          // here, which must not pin the bar open forever.
          const keep = self.scroll() < HIDE_AFTER || openRef.current || !!scope.querySelector(":focus-visible");
          setHidden(!keep && self.direction === 1);
        },
      });
      const onFocusIn = (e: FocusEvent) => {
        if ((e.target as Element).matches(":focus-visible")) setHidden(false);
      };
      scope.addEventListener("focusin", onFocusIn);

      return () => {
        offIntro?.();
        st.kill();
        scope.removeEventListener("focusin", onFocusIn);
      };
    },
    header,
  );

  return (
    <>
      {/* Named view transition: the nav stays anchored while pages wipe beneath it. */}
      <header
        ref={header}
        className="fixed inset-x-0 top-0 z-50 px-gutter pt-4"
        style={{ viewTransitionName: "site-header" }}
      >
        <div
          className={cn(
            "mx-auto flex max-w-site items-center justify-between rounded-full py-2.5 ps-5 pe-2.5 transition-colors duration-(--duration-fast)",
            open
              ? "bg-transparent text-mist"
              : "bg-mist/95 text-navy shadow-[0_8px_30px_-12px_rgb(16_29_54/0.25)] ring-1 ring-navy/10 backdrop-blur-md",
          )}
        >
          <Link href={localePath(locale, "/")} onClick={close} aria-label={labels.homeLabel}>
            <Logo />
          </Link>
          <nav aria-label={labels.primaryNav} className="hidden items-center gap-6 whitespace-nowrap text-sm font-medium lg:flex xl:gap-8">
            {/* usePathname is URL data: inside Suspense so it never blocks the static shell. */}
            <Suspense fallback={<NavLinks items={nav} />}>
              <ActiveNavLinks items={nav} />
            </Suspense>
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitch
              locale={locale}
              labels={labels.language}
              className="inline-flex min-h-10 items-center rounded-full px-3 text-sm font-medium transition-colors hover:text-teal-ink"
            />
            <MagneticButton className="hidden will-change-transform sm:inline-block" strength={0.25}>
              <Link
                href={labels.primary.href}
                className="inline-flex whitespace-nowrap rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-mist transition-colors hover:bg-teal-ink"
              >
                {labels.primary.label}
              </Link>
            </MagneticButton>
            <button
              ref={toggle}
              type="button"
              className="flex h-10 items-center gap-3 rounded-full px-3 text-sm font-medium lg:hidden"
              aria-expanded={open}
              aria-controls="menu-overlay"
              onClick={() => setOpen((o) => !o)}
            >
              {/* Arabic labels run wider: on phones the label stays for screen readers only, so the bar never overflows. */}
              <span className="max-sm:rtl:sr-only">{open ? labels.close : labels.menu}</span>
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
      <MenuOverlay
        open={open}
        onClose={close}
        returnFocusRef={toggle}
        locale={locale}
        nav={nav}
        legal={legal}
        label={labels.mainMenu}
        email={email}
        language={labels.language}
      />
    </>
  );
}

function ActiveNavLinks({ items }: { items: MainNavItem[] }) {
  return <NavLinks items={items} pathname={usePathname()} />;
}

/** Underline grows on hover; the current section keeps it, with aria-current. */
function NavLinks({ items, pathname }: { items: MainNavItem[]; pathname?: string }) {
  return items.map((item) => {
    const active = pathname !== undefined && (pathname === item.href || pathname.startsWith(`${item.href}/`));
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right rtl:after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-(--duration-base) after:ease-(--ease-out-expo) hover:after:origin-left rtl:hover:after:origin-right hover:after:scale-x-100",
          active && "after:origin-left rtl:after:origin-right after:scale-x-100",
          // Laptop widths fit four links; the rest join from xl (all six are in the menu and footer).
          item.wide && "hidden xl:inline",
        )}
      >
        {item.label}
      </Link>
    );
  });
}
