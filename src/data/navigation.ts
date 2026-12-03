import type { NavItem } from "@/types";
import { getDictionary, localePath, type Locale } from "@/i18n";
import { getPageCopy } from "@/i18n/pages";
import { REGIONS, regionPath } from "./regions";

/**
 * Main navigation. The desktop bar shows the first four at laptop widths
 * and all six from `xl` (`wide`); the phone menu and footer show all six.
 */
const MAIN = [
  { href: "/how-it-works", key: "howItWorks" },
  { href: "/where-we-send", key: "whereWeSend" },
  { href: "/faq", key: "faq" },
  { href: "/about", key: "about" },
  { href: "/insights", key: "insights", wide: true },
  { href: "/contact", key: "contact", wide: true },
] as const;

export type MainNavItem = NavItem & { wide?: boolean };

/** Main navigation for a locale: translated labels, locale-prefixed paths. */
export function mainNav(locale: Locale): MainNavItem[] {
  const t = getDictionary(locale).nav;
  return MAIN.map((item) => ({
    href: localePath(locale, item.href),
    label: t[item.key],
    ...("wide" in item ? { wide: item.wide } : {}),
  }));
}

/** Footer "Send from" list: the four region pages. */
export function regionNav(locale: Locale): { title: string; items: NavItem[] } {
  const t = getPageCopy(locale).regions;
  return {
    title: t.shared.footer,
    items: REGIONS.map((r) => ({ href: localePath(locale, regionPath(r)), label: t[r.key].footer })),
  };
}

export function legalNav(locale: Locale): NavItem[] {
  const t = getDictionary(locale).nav;
  return [
    { href: localePath(locale, "/privacy-policy"), label: t.privacy },
    { href: localePath(locale, "/terms"), label: t.terms },
  ];
}
