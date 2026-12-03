"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { localePath, locales, splitLocale, type Locale } from "@/i18n/config";

export type LanguageSwitchLabels = { text: string; label: string };

/**
 * Link to the same page in the other language. A plain <a>, not next/link:
 * each language has its own root layout, and a full document load resets
 * smooth scroll, pinned sections and the intro cleanly in the new direction.
 * The path is URL data, so it's read inside Suspense (static shell first,
 * falling back to the other language's home page).
 */
export function LanguageSwitch({
  locale,
  labels,
  className,
  onNavigate,
}: {
  locale: Locale;
  labels: LanguageSwitchLabels;
  className?: string;
  onNavigate?: () => void;
}) {
  const other = locales.find((l) => l !== locale)!;
  const link = (href: string) => (
    <a href={href} hrefLang={other} lang={other} aria-label={labels.label} className={className} onClick={onNavigate}>
      {labels.text}
    </a>
  );
  return (
    <Suspense fallback={link(localePath(other, "/"))}>
      <CurrentPath>{(path) => link(localePath(other, path))}</CurrentPath>
    </Suspense>
  );
}

function CurrentPath({ children }: { children: (path: string) => React.ReactNode }) {
  const [, path] = splitLocale(usePathname());
  return children(path);
}
