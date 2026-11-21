import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    // /styleguide is development-only and already 404s in production.
    rules: { userAgent: "*", allow: "/", disallow: "/styleguide" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
