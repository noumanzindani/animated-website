import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { indexablePaths, sitemapPaths } from "@/lib/page-status";
import { localePath, locales } from "@/i18n/config";

const absolute = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/**
 * Only pages that may be indexed: drafts (open facts, pending legal or
 * Arabic review) are left out until they are complete. See lib/page-status.ts.
 * Alternates list only the languages in which that page is indexable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const ok = indexablePaths(sitemapPaths());
  const has = (locale: string, path: string) => ok.some((p) => p.locale === locale && p.path === path);
  return ok.map(({ locale, path }) => ({
    url: absolute(localePath(locale, path)),
    alternates: {
      languages: Object.fromEntries(locales.filter((l) => has(l, path)).map((l) => [l, absolute(localePath(l, path))])),
    },
  }));
}
