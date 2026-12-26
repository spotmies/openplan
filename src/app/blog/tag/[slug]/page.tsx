import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ListingView, { pageNumber } from "@/components/blog/ListingView";
import { getTag, listPosts } from "@/lib/blog/api";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

export async function generateMetadata({ params, searchParams }: PageProps<"/blog/tag/[slug]">): Promise<Metadata> {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const tag = await getTag(slug);
  if (!tag) return { title: "Not found | OpenPlan AI", robots: { index: false } };
  const page = pageNumber(sp.page);
  return pageMetadata({
    title: `${tag.name}${page > 1 ? `, page ${page}` : ""} | OpenPlan AI Blog`,
    description: `OpenPlan AI articles tagged ${tag.name}.`,
    path: `/blog/tag/${slug}${page > 1 ? `?page=${page}` : ""}`,
    kicker: "OpenPlan AI Blog",
    // Tag pages with a single post are thin; index them once they collect a few articles.
    noindex: (tag.postCount ?? 0) < 3,
  });
}

export default async function TagPage({ params, searchParams }: PageProps<"/blog/tag/[slug]">) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const tag = await getTag(slug);
  if (!tag) notFound();
  const list = await listPosts({ tag: slug, page: pageNumber(sp.page), limit: 12 });
  return <ListingView kicker="Topic" title={`#${tag.name}`} path={`/blog/tag/${slug}`} list={list} />;
}
