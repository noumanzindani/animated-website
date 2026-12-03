import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { indexablePaths, sitemapPaths } from "@/lib/page-status";

export default function robots(): MetadataRoute.Robots {
  // While every page is still a draft the sitemap is empty, so don't advertise it.
  const listed = indexablePaths(sitemapPaths()).length > 0;
  return {
    // /styleguide is development-only and already 404s in production.
    rules: { userAgent: "*", allow: "/", disallow: "/styleguide" },
    ...(listed ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
