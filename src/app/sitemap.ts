import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { insights } from "@/data/insights";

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
  return paths.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
