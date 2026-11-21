import { en, type Dictionary } from "./dictionaries/en";
import { ar } from "./dictionaries/ar";
import type { Locale } from "./config";

export type { Dictionary };
export * from "./config";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

/** Interface and page copy for a locale (server side; pass slices to client components). */
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

/** Fills "{name}" placeholders: fill("{n} min read", { n: 6 }) → "6 min read". */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}
