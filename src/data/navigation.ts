import type { NavItem } from "@/types";
import { getDictionary, localePath, type Locale } from "@/i18n";

// Route paths follow the original site map; labels come from the dictionary.
const MAIN = [
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/projects", key: "projects" },
  { href: "/insights", key: "insights" },
  { href: "/contact", key: "contact" },
] as const;

/** Main navigation for a locale: translated labels, locale-prefixed paths. */
export function mainNav(locale: Locale): NavItem[] {
  const t = getDictionary(locale).nav;
  return MAIN.map(({ href, key }) => ({ href: localePath(locale, href), label: t[key] }));
}

export function legalNav(locale: Locale): NavItem[] {
  return [{ href: localePath(locale, "/privacy-policy"), label: getDictionary(locale).nav.privacy }];
}
