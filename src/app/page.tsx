import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import type { HomeBlogPost } from "@/components/BlogSection";
import IndexView from "@/views/Index";
import { listPosts } from "@/lib/blog/api";
import { isOptimizableImage } from "@/lib/blog/config";
import { pageMetadata } from "@/lib/seo/metadata";
import { SITE_META_DESCRIPTION, softwareApplicationLd } from "@/lib/seo/site";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "OpenPlan AI: BOMs, ECOs and requirements for hardware",
  description: SITE_META_DESCRIPTION,
  path: "/",
});

export default async function Page() {
  // Latest three articles for the home page's blog section; empty (section hidden) if the API is unreachable.
  const { data } = await listPosts({ limit: 3 });
  const posts: HomeBlogPost[] = data.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category?.name ?? null,
    readingMinutes: p.readingMinutes,
    image: p.cover?.url ?? null,
    imageAlt: p.coverAlt || p.cover?.alt || "",
    // Decided here: the API host is a server-only setting, so the browser can't tell on its own.
    imageOptimizable: p.cover ? isOptimizableImage(p.cover.url) : false,
  }));
  return (
    <>
      <JsonLd data={softwareApplicationLd()} />
      <IndexView posts={posts} />
    </>
  );
}
