import { SITE_URL } from "@/lib/blog/config";
import { isIndexableHost } from "@/lib/seo/indexing";

/**
 * robots.txt, per host. On www.openplanai.com everyone may crawl, AI crawlers included (GPTBot, ClaudeBot,
 * PerplexityBot, Google-Extended): being quoted by answer engines is the point of the blog. Every other host
 * (QA, previews, localhost) is closed to crawlers.
 */
export function GET(request: Request) {
  const body = isIndexableHost(request.headers.get("host"))
    ? ["User-agent: *", "Allow: /", "Disallow: /api/", "Disallow: /blog/preview/", "", `Sitemap: ${SITE_URL}/sitemap.xml`, `Host: ${SITE_URL}`]
    : ["# Not the public site. The real one is " + SITE_URL, "User-agent: *", "Disallow: /"];
  return new Response(body.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
