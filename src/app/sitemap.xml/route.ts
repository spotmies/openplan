import { getSitemap } from "@/lib/blog/api";
import { BLOG_API_URL, SITE_URL } from "@/lib/blog/config";
import { STATIC_ROUTES } from "@/lib/seo/staticRoutes";

export const revalidate = 3600;

type Entry = { url: string; lastModified?: string; changeFrequency?: string; priority: number };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * /sitemap.xml. A plain route, like the RSS feed and llms.txt, not Next's sitemap.ts: the live sitemap.ts copy
 * stopped refreshing for days (no articles in it) while those two, with the same data and timing, kept up.
 */
export async function GET() {
  const blog = await getSitemap();
  // A failed refresh keeps the last good copy, instead of publishing a sitemap without the articles. During a build
  // there is no earlier copy, so the static pages go out and the articles follow on the first refresh.
  if (!blog && BLOG_API_URL && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("Sitemap not refreshed: the blog API did not answer");
  }

  const entries: Entry[] = [
    ...STATIC_ROUTES.map((r) => ({
      url: `${SITE_URL}${r.path === "/" ? "" : r.path}`,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...(blog?.posts ?? [])
      .filter((p) => !p.noindex)
      .map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updatedAt, changeFrequency: "monthly", priority: 0.7 })),
    ...(blog?.categories ?? []).map((c) => ({ url: `${SITE_URL}/blog/category/${c.slug}`, lastModified: c.updatedAt, priority: 0.5 })),
    ...(blog?.authors ?? []).map((a) => ({ url: `${SITE_URL}/blog/author/${a.slug}`, lastModified: a.updatedAt, priority: 0.4 })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) =>
      `<url>\n<loc>${esc(e.url)}</loc>\n${e.lastModified ? `<lastmod>${new Date(e.lastModified).toISOString()}</lastmod>\n` : ""}${
        e.changeFrequency ? `<changefreq>${e.changeFrequency}</changefreq>\n` : ""
      }<priority>${e.priority}</priority>\n</url>`,
  )
  .join("\n")}
</urlset>
`;

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
