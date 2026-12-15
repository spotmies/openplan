import { listPosts } from "@/lib/blog/api";
import { SITE_URL } from "@/lib/blog/config";
import { SITE_DESCRIPTION } from "@/lib/seo/site";

export const revalidate = 3600;

/**
 * /llms.txt (llmstxt.org): a plain-text map of the site for AI assistants and answer engines.
 */
export async function GET() {
  const { data } = await listPosts({ limit: 50 });
  const pages: Array<[string, string, string]> = [
    ["Home", "/", "What OpenPlan is and who it is for"],
    ["Pricing", "/pricing", "Plans, per-project pricing and what is included"],
    ["Security", "/security", "How customer data is protected, including encryption at rest"],
    ["Customers", "/customers", "Teams using OpenPlan"],
    ["Docs", "/docs", "Product documentation"],
    ["Medtech", "/industries/medtech", "OpenPlan for medical device teams"],
    ["Drones", "/industries/drone", "OpenPlan for drone and UAV teams"],
    ["Automotive", "/industries/automotive", "OpenPlan for automotive hardware teams"],
    ["Consumer electronics", "/industries/consumer-electronics", "OpenPlan for consumer electronics teams"],
    ["Industrial equipment", "/industries/industrial-equipment", "OpenPlan for industrial equipment makers"],
    ["About", "/about", "The company and team"],
    ["Contact", "/contact", "How to reach us"],
  ];

  const body = `# OpenPlan

> ${SITE_DESCRIPTION}

## Pages

${pages.map(([name, path, desc]) => `- [${name}](${SITE_URL}${path}): ${desc}`).join("\n")}

## Blog

- [All articles](${SITE_URL}/blog): Index of articles
- [RSS feed](${SITE_URL}/blog/rss.xml)
${data.map((p) => `- [${p.title.replace(/[\[\]]/g, "")}](${SITE_URL}/blog/${p.slug}): ${p.excerpt.replace(/\s+/g, " ")}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
