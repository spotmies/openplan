import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { BLOG_SITE_SECRET } from "@/lib/blog/config";

/**
 * Called by the backend after a post is published, edited, unpublished or goes live on schedule:
 * POST { tags: ["blog", "blog:post:<slug>", …] } with header x-blog-site-secret.
 */
export async function POST(request: Request) {
  const given = request.headers.get("x-blog-site-secret") ?? "";
  if (!BLOG_SITE_SECRET || !safeEqual(given, BLOG_SITE_SECRET)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { tags?: unknown } | null;
  const tags = Array.isArray(body?.tags)
    ? body.tags.filter((t): t is string => typeof t === "string" && /^blog(:[a-z]+:[a-z0-9-]+)?$/.test(t)).slice(0, 50)
    : [];
  if (!tags.length) return NextResponse.json({ error: "No valid tags" }, { status: 400 });

  // expire: 0 — the next visitor gets fresh content (an unpublished post must disappear, not linger once more).
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  return NextResponse.json({ revalidated: tags });
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
