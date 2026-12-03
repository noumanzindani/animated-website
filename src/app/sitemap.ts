import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { insights } from "@/data/insights";
import { localePath, locales } from "@/i18n/config";

const absolute = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

// Every page in every language, each entry listing its language alternates.
// No lastModified: the content is sample data, so there are no real edit
// dates to report. Add them once content comes from a source that tracks them.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/projects",
    ...projects.map((p) => `/projects/${p.slug}`),
    "/insights",
    ...insights.map((i) => `/insights/${i.slug}`),
    "/contact",
    "/privacy-policy",
  ];
  const alternates = (path: string) => ({
    languages: Object.fromEntries(locales.map((l) => [l, absolute(localePath(l, path))])),
  });
  return locales.flatMap((locale) =>
    paths.map((path) => ({ url: absolute(localePath(locale, path)), alternates: alternates(path) })),
  );
}
