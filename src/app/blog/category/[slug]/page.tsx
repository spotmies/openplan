import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ListingView, { pageNumber } from "@/components/blog/ListingView";
import { getCategory, listPosts } from "@/lib/blog/api";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

export async function generateMetadata({ params, searchParams }: PageProps<"/blog/category/[slug]">): Promise<Metadata> {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const category = await getCategory(slug);
  if (!category) return { title: "Not found | OpenPlan AI", robots: { index: false } };
  const page = pageNumber(sp.page);
  const path = `/blog/category/${slug}${page > 1 ? `?page=${page}` : ""}`;
  return pageMetadata({
    title: `${category.seoTitle || category.name}${page > 1 ? `, page ${page}` : ""} | OpenPlan AI Blog`,
    description: category.seoDescription || category.description || `Articles about ${category.name.toLowerCase()} for hardware teams.`,
    path,
    kicker: "OpenPlan AI Blog",
  });
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/blog/category/[slug]">) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const category = await getCategory(slug);
  if (!category) notFound();
  const list = await listPosts({ category: slug, page: pageNumber(sp.page), limit: 12 });
  return (
    <ListingView
      kicker="Category"
      title={category.name}
      description={category.description}
      path={`/blog/category/${slug}`}
      list={list}
      extraLd={[{ "@type": "CollectionPage", name: category.name, description: category.description ?? undefined }]}
    />
  );
}
