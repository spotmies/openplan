import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ArticleView from "@/components/blog/ArticleView";
import { getPost, getRecentPosts, getRelatedPosts, listPosts } from "@/lib/blog/api";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;
// Posts published after the build render on first visit, then stay cached.
export const dynamicParams = true;

export async function generateStaticParams() {
  // A failed fetch returns an empty list: the build never depends on the API being up.
  const latest = await listPosts({ limit: 50 });
  return latest.data.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post || "redirectTo" in post) return { title: "Article not found | OpenPlan AI", robots: { index: false } };

  const image = post.ogImage ?? post.cover;
  const base = pageMetadata({
    title: `${post.seoTitle || post.title} | OpenPlan AI Blog`,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    noindex: post.noindex,
    kicker: post.category?.name ?? "OpenPlan AI Blog",
    image: image
      ? { url: image.url, width: image.width ?? undefined, height: image.height ?? undefined, alt: post.coverAlt || image.alt || post.title }
      : undefined,
  });
  return {
    ...base,
    // Cross-posted articles point search engines at the original.
    alternates: { canonical: post.canonicalUrl || `/blog/${post.slug}` },
    authors: post.authors.map((a) => ({ name: a.name, url: `/blog/author/${a.slug}` })),
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.contentUpdatedAt ?? post.publishedAt ?? undefined,
      authors: post.authors.map((a) => a.name),
      section: post.category?.name,
      tags: post.tags.map((t) => t.name),
    },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  // A renamed post: 308 to its new address so links and rankings carry over.
  if ("redirectTo" in post) permanentRedirect(`/blog/${post.redirectTo}`);

  const [related, recent] = await Promise.all([getRelatedPosts(post.slug), getRecentPosts(post.id)]);
  return <ArticleView post={post} related={related} recent={recent} />;
}
