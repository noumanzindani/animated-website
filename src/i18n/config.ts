/**
 * Languages. English is the default and stays unprefixed (/about); every
 * other language lives under its own prefix (/ar/about). Each language has
 * its own root layout, so switching language is always a full page load,
 * which resets Lenis, ScrollTrigger pins and the intro gate cleanly.
 */
export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { dir: "ltr" | "rtl"; label: string; ogLocale: string }> = {
  en: { dir: "ltr", label: "English", ogLocale: "en_US" },
  ar: { dir: "rtl", label: "العربية", ogLocale: "ar_AR" },
};

export const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale);

/** Internal path for a locale: "/about" → "/ar/about"; "/" → "/ar". External and hash links pass through. */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale || !path.startsWith("/")) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Splits a pathname into its locale and the locale-free path ("/ar/about" → ["ar", "/about"]). */
export function splitLocale(pathname: string): [Locale, string] {
  const [, first, ...rest] = pathname.split("/");
  if (isLocale(first) && first !== defaultLocale) return [first, `/${rest.join("/")}`.replace(/\/$/, "") || "/"];
  return [defaultLocale, pathname || "/"];
}
