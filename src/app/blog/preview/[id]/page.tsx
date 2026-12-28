import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import ArticleView from "@/components/blog/ArticleView";
import { getPreviewPost, getRecentPosts } from "@/lib/blog/api";
import { PREVIEW_COOKIE } from "@/lib/blog/preview";

// Drafts are never cached or indexed.
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Preview | OpenPlan AI Blog", robots: { index: false, follow: false } };

export default async function BlogPreviewPage({ params }: PageProps<"/blog/preview/[id]">) {
  const { id } = await params;
  const raw = (await cookies()).get(PREVIEW_COOKIE)?.value ?? "";
  const [cookieId, token] = [raw.slice(0, raw.indexOf(":")), raw.slice(raw.indexOf(":") + 1)];
  if (!raw.includes(":") || cookieId !== id) notFound();

  const post = await getPreviewPost(id, token);
  if (!post) notFound();
  return <ArticleView post={post} related={[]} recent={await getRecentPosts(post.id)} preview />;
}
