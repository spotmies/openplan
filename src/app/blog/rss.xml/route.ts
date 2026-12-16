import { listPosts } from "@/lib/blog/api";
import { BLOG_NAME, SITE_URL, absoluteUrl } from "@/lib/blog/config";

export const revalidate = 3600;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS 2.0 feed of the latest 30 articles (/blog/rss.xml). */
export async function GET() {
  const { data } = await listPosts({ limit: 30 });
  const items = data
    .map((p) => {
      const url = absoluteUrl(`/blog/${p.slug}`);
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(p.excerpt)}</description>
      ${p.publishedAt ? `<pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>` : ""}
      ${p.authors.map((a) => `<dc:creator>${esc(a.name)}</dc:creator>`).join("")}
      ${p.category ? `<category>${esc(p.category.name)}</category>` : ""}
      ${p.cover ? `<enclosure url="${esc(p.cover.url)}" type="${esc(p.cover.mime)}" length="0" />` : ""}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(BLOG_NAME)}</title>
    <link>${SITE_URL}/blog</link>
    <description>Practical articles on BOM management, engineering change and running hardware programs.</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
