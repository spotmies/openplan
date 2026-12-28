import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { isOptimizableImage } from "@/lib/blog/config";
import { formatDate } from "@/lib/blog/format";
import type { BlogPostSummary } from "@/lib/blog/types";
import { MONO_LABEL } from "./ui";

export function PostMeta({ post }: { post: BlogPostSummary }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${MONO_LABEL} text-white/55`}>
      {post.category && <span className="text-brand-light">{post.category.name}</span>}
      {post.category && <span className="h-px w-4 bg-white/20" aria-hidden />}
      {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
      <span aria-hidden>·</span>
      <span>{post.readingMinutes} min read</span>
    </div>
  );
}

export function CoverImage({
  post,
  sizes,
  priority,
  className = "",
}: {
  post: BlogPostSummary;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!post.cover) return <div className={`h-full w-full bg-[#111] ${className}`} aria-hidden />;
  return (
    <Image
      src={post.cover.url}
      alt={post.coverAlt || post.cover.alt || ""}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={!isOptimizableImage(post.cover.url)}
      className={`object-cover ${className}`}
    />
  );
}

/** A post in a grid. The whole card is one link; the title is the link's accessible name. */
export default function PostCard({ post, headingLevel = 2 }: { post: BlogPostSummary; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <article className="group relative flex h-full flex-col bg-[#0A0A0B] p-5 shadow-[0_0_0_1px_#232324] transition-colors duration-300 ease-out hover:bg-[#0f0f11] sm:p-6">
      <div className="relative aspect-[1.91/1] overflow-hidden border border-white/[0.08] bg-[#111]">
        <CoverImage
          post={post}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-5">
        <PostMeta post={post} />
      </div>
      <H className="mt-3 text-balance text-[20px] font-medium leading-[1.2] tracking-[-0.025em]">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 focus:outline-none focus-visible:underline">
          {post.title}
        </Link>
      </H>
      <p className="mt-3 line-clamp-3 text-[14.5px] leading-relaxed text-white/50">{post.excerpt}</p>
      <span className={`mt-auto inline-flex items-center gap-1.5 pt-6 ${MONO_LABEL} text-[12px] text-white/80 transition-colors duration-300 ease-out group-hover:text-brand-light`}>
        Read article
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </span>
    </article>
  );
}

export function PostGrid({ posts, headingLevel = 2 }: { posts: BlogPostSummary[]; headingLevel?: 2 | 3 }) {
  return (
    // Each card draws its own hairline, so a last row that isn't full stays empty instead of showing a grey block.
    <div className="grid gap-px p-px md:grid-cols-2 xl:grid-cols-3">
      {posts.map((p) => (
        <PostCard key={p.id} post={p} headingLevel={headingLevel} />
      ))}
    </div>
  );
}

/**
 * The newest posts, as a compact list beside an article. Desktop only: on phones the "Keep reading" cards follow
 * the article directly, so this list would only repeat them.
 */
export function RecentPosts({ posts }: { posts: BlogPostSummary[] }) {
  return (
    <section aria-labelledby="recent-posts" className="hidden border border-white/[0.1] p-5 lg:block">
      <h2 id="recent-posts" className={`${MONO_LABEL} text-white/55`}>
        Recent blogs
      </h2>
      <ul className="mt-1 divide-y divide-white/[0.08]">
        {posts.map((p) => (
          <li key={p.id} className="group relative flex gap-4 py-4 last:pb-0">
            <div className="relative h-[60px] w-[84px] flex-none overflow-hidden border border-white/[0.08] bg-[#111]">
              <CoverImage post={p} sizes="84px" />
            </div>
            <div className="min-w-0">
              <h3 className="line-clamp-2 text-[15px] font-medium leading-snug tracking-[-0.01em] transition-colors group-hover:text-brand-light">
                <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0 focus:outline-none focus-visible:underline">
                  {p.title}
                </Link>
              </h3>
              {p.publishedAt && (
                <time dateTime={p.publishedAt} className={`mt-2 block ${MONO_LABEL} text-white/55`}>
                  {formatDate(p.publishedAt)}
                </time>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
