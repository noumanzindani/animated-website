import { jsonLdString } from "@/lib/structured-data";
import { pageStatus } from "@/lib/page-status";
import type { Locale } from "@/i18n/config";

/**
 * A JSON-LD script. With `path`, it renders only once that page is out of
 * draft, for markup that repeats page copy (see lib/structured-data.ts).
 */
export function JsonLd({ data, path, locale }: { data: Record<string, unknown>; path?: string; locale?: Locale }) {
  if (path && locale && pageStatus(path, locale).draft) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
