import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ListingView, { pageNumber } from "@/components/blog/ListingView";
import { getAuthor, listPosts } from "@/lib/blog/api";
import { absoluteUrl, isOptimizableImage } from "@/lib/blog/config";
import { personLd } from "@/lib/blog/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

export async function generateMetadata({ params, searchParams }: PageProps<"/blog/author/[slug]">): Promise<Metadata> {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const author = await getAuthor(slug);
  if (!author) return { title: "Not found | OpenPlan AI", robots: { index: false } };
  const page = pageNumber(sp.page);
  return pageMetadata({
    title: `${author.name}${author.jobTitle ? `, ${author.jobTitle}` : ""} | OpenPlan AI Blog`,
    description: author.bio?.slice(0, 160) || `Articles by ${author.name} on the OpenPlan AI blog.`,
    path: `/blog/author/${slug}${page > 1 ? `?page=${page}` : ""}`,
    type: "profile",
    kicker: "Author",
    image: author.avatar ? { url: author.avatar.url, width: author.avatar.width ?? undefined, height: author.avatar.height ?? undefined } : undefined,
  });
}

export default async function AuthorPage({ params, searchParams }: PageProps<"/blog/author/[slug]">) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const author = await getAuthor(slug);
  if (!author) notFound();
  const list = await listPosts({ author: slug, page: pageNumber(sp.page), limit: 12 });
  const description = [author.jobTitle, author.bio].filter(Boolean).join(". ");
  return (
    <ListingView
      kicker="Author"
      title={author.name}
      description={description || null}
      path={`/blog/author/${slug}`}
      list={list}
      extraLd={[{ "@type": "ProfilePage", url: absoluteUrl(`/blog/author/${slug}`), mainEntity: personLd(author) }]}
      aside={
        author.avatar ? (
          <span className="relative block h-28 w-28 overflow-hidden rounded-full border border-white/15">
            <Image src={author.avatar.url} alt={author.name} fill sizes="112px" unoptimized={!isOptimizableImage(author.avatar.url)} className="object-cover" />
          </span>
        ) : null
      }
    />
  );
}
