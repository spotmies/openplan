import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/blog/config";

/**
 * Everyone may crawl the marketing site, including AI crawlers (GPTBot, ClaudeBot, PerplexityBot,
 * Google-Extended): being quoted by answer engines is the point of the blog. Internal routes stay out.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/blog/preview/", "/test-video", "/test-rover-anatomy"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
