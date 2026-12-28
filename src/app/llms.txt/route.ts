import { listPosts } from "@/lib/blog/api";
import { SITE_URL } from "@/lib/blog/config";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo/site";

export const revalidate = 3600;

/**
 * /llms.txt (llmstxt.org): a plain-text map of the site for AI assistants and answer engines.
 */
export async function GET() {
  const { data } = await listPosts({ limit: 50 });
  const pages: Array<[string, string, string]> = [
    ["Home", "/", "What OpenPlan AI is and who it is for"],
    ["Pricing", "/pricing", "Plans, per-project pricing and what is included"],
    ["Security", "/security", "How customer data is protected, including encryption at rest"],
    ["BOM management", "/features/bom-management", "Multi-level BOMs with approvals, revision history and cost"],
    ["Engineering changes", "/features/engineering-changes", "Engineering change orders from draft to release"],
    ["Requirements traceability", "/features/requirements-traceability", "Requirements linked to parts, tests and changes"],
    ["Compared with spreadsheets and PLM", "/compare/spreadsheets-and-plm", "When each option fits"],
    ["Who it is for", "/who-its-for", "Roles and industries, and when it is not a fit"],
    ["Medtech", "/industries/medtech", "OpenPlan AI for medical device teams"],
    ["Drones", "/industries/drone", "OpenPlan AI for drone and UAV teams"],
    ["Automotive", "/industries/automotive", "OpenPlan AI for automotive hardware teams"],
    ["Consumer electronics", "/industries/consumer-electronics", "OpenPlan AI for consumer electronics teams"],
    ["Industrial equipment", "/industries/industrial-equipment", "OpenPlan AI for industrial equipment makers"],
    ["About", "/about", "The company and team"],
    ["Contact", "/contact", "How to reach us"],
  ];

  const body = `# ${SITE_NAME}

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
