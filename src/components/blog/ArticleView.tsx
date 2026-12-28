import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Linkedin, UserRound } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { isOptimizableImage } from "@/lib/blog/config";
import { formatDate, wasUpdated } from "@/lib/blog/format";
import { blogPostingLd, breadcrumbLd, faqLd, postUrl, personLd, videoLds } from "@/lib/blog/jsonld";
import type { BlogAuthor, BlogPost, BlogPostSummary } from "@/lib/blog/types";
import BlogContent from "./BlogContent";
import BlogShell from "./BlogShell";
import NewsletterForm from "./NewsletterForm";
import { PostGrid, RecentPosts } from "./PostCard";
import ReadingProgress from "./ReadingProgress";
import ShareBar from "./ShareBar";
import { FRAME, MONO_LABEL, PAD } from "./ui";

/** Every part of the article shares this width, so all left and right edges line up. */
const WIDTH = "mx-auto max-w-[1280px]";

/**
 * The article page. Text is in the server HTML and visible on load (no reveal animation on content), so crawlers
 * and AI answer engines read the whole article without running JavaScript.
 */
export default function ArticleView({
  post,
  related,
  recent,
  preview = false,
}: {
  post: BlogPost;
  related: BlogPostSummary[];
  recent: BlogPostSummary[];
  preview?: boolean;
}) {
  const url = postUrl(post.slug);
  const updated = wasUpdated(post.publishedAt, post.contentUpdatedAt);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    ...(post.category ? [{ name: post.category.name, path: `/blog/category/${post.category.slug}` }] : []),
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  return (
    <BlogShell>
      {!preview && (
        <JsonLd
          data={[
            blogPostingLd(post),
            breadcrumbLd(crumbs),
            ...post.authors.map(personLd),
            ...(post.faq.length ? [faqLd(post.faq)] : []),
            ...videoLds(post),
          ]}
        />
      )}
      <ReadingProgress targetId="article-body" />

      {preview && (
        <div className={`fixed inset-x-0 bottom-0 z-[70] bg-brand px-4 py-2 text-center ${MONO_LABEL} text-white`}>
          Preview · not published · only people with this link can see it
        </div>
      )}

      <article>
        <header className={`${FRAME} ${PAD} pt-28 md:pt-36`}>
          <div className={WIDTH}>
            <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 ${MONO_LABEL} text-white/55`}>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
              {post.category && (
                <>
                  <ChevronRight className="h-3 w-3" aria-hidden />
                  <Link href={`/blog/category/${post.category.slug}`} className="text-brand-light hover:text-white">
                    {post.category.name}
                  </Link>
                </>
              )}
            </nav>

            <div className="mt-8">
              <h1 className="text-balance text-[clamp(2.2rem,4.6vw,3.8rem)] font-medium leading-[1.05] tracking-[-0.045em]">{post.title}</h1>
              {post.subtitle && <p className="mt-5 text-pretty text-[clamp(1.1rem,1.6vw,1.35rem)] leading-relaxed text-white/60">{post.subtitle}</p>}

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-white/[0.08] py-5">
                <Bylines authors={post.authors} />
                <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${MONO_LABEL} text-white/55`}>
                  {post.publishedAt && (
                    <span>
                      Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    </span>
                  )}
                  {updated && post.contentUpdatedAt && (
                    <span>
                      · Updated <time dateTime={post.contentUpdatedAt}>{formatDate(post.contentUpdatedAt)}</time>
                    </span>
                  )}
                  <span>· {post.readingMinutes} min read</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className={`${FRAME} ${PAD} pb-16 pt-10 md:pt-12`}>
          <div className={`${WIDTH} grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-[72px]`}>
            <div className="min-w-0">
              {post.cover && (
                <figure className="mb-10 md:mb-12">
                  <div className="relative aspect-[1.91/1] overflow-hidden border border-white/[0.08] bg-[#111]">
                    <Image
                      src={post.cover.url}
                      alt={post.coverAlt || post.cover.alt || ""}
                      fill
                      priority
                      sizes="(min-width: 1024px) 870px, 100vw"
                      unoptimized={!isOptimizableImage(post.cover.url)}
                      className="object-cover"
                    />
                  </div>
                  {post.cover.caption && <figcaption className="mt-3 text-center text-[13px] text-white/55">{post.cover.caption}</figcaption>}
                </figure>
              )}

              <div id="article-body">
                {post.keyTakeaways.length > 0 && (
                  <section aria-labelledby="takeaways" className="mb-12 border border-white/[0.1] bg-[#0d0d0e] p-6">
                    <h2 id="takeaways" className={`${MONO_LABEL} text-brand-light`}>
                      Key takeaways
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {post.keyTakeaways.map((t, i) => (
                        <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-white/85">
                          <span className="mt-[0.7em] h-px w-3 flex-none bg-brand" aria-hidden />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {post.toc.length > 2 && (
                  <details className="mb-10 border border-white/[0.1] p-4 lg:hidden">
                    <summary className={`cursor-pointer ${MONO_LABEL} text-white/70`}>On this page</summary>
                    <TocList toc={post.toc} />
                  </details>
                )}

                <BlogContent doc={post.contentJson} />

                {post.faq.length > 0 && (
                  <section aria-labelledby="faq" className="mt-16 border-t border-white/[0.08] pt-10">
                    <h2 id="faq" className="text-[clamp(1.6rem,2.4vw,2rem)] font-medium tracking-[-0.025em]">
                      Frequently asked questions
                    </h2>
                    <dl className="mt-6 space-y-6">
                      {post.faq.map((f, i) => (
                        <div key={i}>
                          <dt className="text-[18px] font-medium text-white">{f.question}</dt>
                          <dd className="mt-2 whitespace-pre-line text-[16.5px] leading-relaxed text-white/70">{f.answer}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}

                {post.tags.length > 0 && (
                  <div className="mt-12 flex flex-wrap gap-2">
                    {post.tags.map((t) => (
                      <Link key={t.id} href={`/blog/tag/${t.slug}`} className={`border border-white/15 px-3 py-1.5 ${MONO_LABEL} text-white/65 hover:border-white/40 hover:text-white`}>
                        #{t.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {post.authors.length > 0 && (
                <section aria-label={post.authors.length > 1 ? "About the authors" : "About the author"} className="mt-12 space-y-4 md:mt-16">
                  {post.authors.map((a) => (
                    <AuthorCard key={a.id} author={a} />
                  ))}
                </section>
              )}
            </div>

            {/* Beside the article on desktop, after it on phones */}
            <aside aria-label="More from the blog" className="min-w-0">
              <div className="space-y-8 lg:sticky lg:top-28">
                {post.toc.length > 2 && (
                  <nav aria-label="On this page" className="hidden max-h-[45vh] overflow-y-auto lg:block">
                    <p className={`${MONO_LABEL} text-white/55`}>On this page</p>
                    <TocList toc={post.toc} />
                  </nav>
                )}
                {recent.length > 0 && <RecentPosts posts={recent} />}
                <ShareBar url={url} title={post.title} />
              </div>
            </aside>
          </div>

          {!preview && (
            <div className={`${WIDTH} mt-16 md:mt-20`}>
              <NewsletterForm source={`post:${post.slug}`} />
            </div>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related" className={`${FRAME} ${PAD} pb-24`}>
          <div className={WIDTH}>
            <h2 id="related" className={`mb-6 ${MONO_LABEL} text-[13px] text-white/55`}>
              Keep reading
            </h2>
            <PostGrid posts={related} headingLevel={3} />
          </div>
        </section>
      )}
    </BlogShell>
  );
}

function TocList({ toc }: { toc: BlogPost["toc"] }) {
  return (
    <ol className="mt-4 space-y-2.5 text-[14px] leading-snug">
      {toc.map((t) => (
        <li key={t.id} className={t.level === 3 ? "pl-4" : ""}>
          <a href={`#${t.id}`} className="text-white/55 transition-colors hover:text-white">
            {t.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

function Avatar({ author, size }: { author: BlogAuthor; size: number }) {
  return (
    <span className="relative flex flex-none items-center justify-center overflow-hidden rounded-full bg-white/10" style={{ width: size, height: size }}>
      {author.avatar ? (
        <Image src={author.avatar.url} alt="" fill sizes={`${size}px`} unoptimized={!isOptimizableImage(author.avatar.url)} className="object-cover" />
      ) : (
        <UserRound className="h-1/2 w-1/2 text-white/50" aria-hidden />
      )}
    </span>
  );
}

function Bylines({ authors }: { authors: BlogAuthor[] }) {
  if (!authors.length) return null;
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2">
        {authors.slice(0, 3).map((a) => (
          <Avatar key={a.id} author={a} size={36} />
        ))}
      </div>
      <p className="text-[15px] text-white/80">
        By{" "}
        {authors.map((a, i) => (
          <span key={a.id}>
            {i > 0 && (i === authors.length - 1 ? " and " : ", ")}
            <Link href={`/blog/author/${a.slug}`} rel="author" className="text-white hover:text-brand-light">
              {a.name}
            </Link>
          </span>
        ))}
      </p>
    </div>
  );
}

function AuthorCard({ author }: { author: BlogAuthor }) {
  return (
    <div className="flex gap-4 border border-white/[0.1] p-5">
      <Avatar author={author} size={56} />
      <div className="min-w-0">
        <p className={`${MONO_LABEL} text-white/55`}>Written by</p>
        <p className="mt-1 text-[17px] font-medium">
          <Link href={`/blog/author/${author.slug}`} className="hover:text-brand-light">
            {author.name}
          </Link>
        </p>
        {author.jobTitle && <p className="text-[14px] text-white/55">{author.jobTitle}</p>}
        {author.bio && <p className="mt-2 text-[15px] leading-relaxed text-white/65">{author.bio}</p>}
        {author.linkedinUrl && (
          <a href={author.linkedinUrl} target="_blank" rel="noopener noreferrer me" className={`mt-3 inline-flex items-center gap-1.5 ${MONO_LABEL} text-white/60 hover:text-white`}>
            <Linkedin className="h-3.5 w-3.5" aria-hidden /> LinkedIn
          </a>
        )}
      </div>
    </div>
  );
}
