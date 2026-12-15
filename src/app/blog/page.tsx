import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import BlogShell from "@/components/blog/BlogShell";
import NewsletterForm from "@/components/blog/NewsletterForm";
import Pagination from "@/components/blog/Pagination";
import { CoverImage, PostGrid, PostMeta } from "@/components/blog/PostCard";
import { FRAME, MONO_LABEL, PAD } from "@/components/blog/ui";
import JsonLd from "@/components/JsonLd";
import { listCategories, listPosts } from "@/lib/blog/api";
import { BLOG_NAME, absoluteUrl } from "@/lib/blog/config";
import { breadcrumbLd, itemListLd } from "@/lib/blog/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

const DESCRIPTION =
  "Practical articles on BOM management, engineering change orders, supply chain and running hardware programs, from the team building OpenPlan.";

const PAGE_SIZE = 12;

const NOTICES: Record<string, string> = {
  confirmed: "You're subscribed. New articles will reach your inbox.",
  unsubscribed: "You've been unsubscribed. You won't receive further emails.",
  invalid: "That link has expired or was already used.",
};

function pageNumber(raw: string | string[] | undefined) {
  const n = Number(Array.isArray(raw) ? raw[0] : raw);
  return Number.isInteger(n) && n > 1 ? n : 1;
}

export async function generateMetadata({ searchParams }: PageProps<"/blog">): Promise<Metadata> {
  const sp = await searchParams;
  const page = pageNumber(sp.page);
  const searching = typeof sp.q === "string" && sp.q.trim() !== "";
  return pageMetadata({
    title: page > 1 ? `Blog, page ${page} | OpenPlan` : "Blog: hardware operations, BOMs and engineering change | OpenPlan",
    description: DESCRIPTION,
    path: page > 1 ? `/blog?page=${page}` : "/blog",
    kicker: "OpenPlan Blog",
    // Search results are thin, duplicate pages: keep them out of the index.
    noindex: searching,
  });
}

export default async function BlogIndexPage({ searchParams }: PageProps<"/blog">) {
  const sp = await searchParams;
  const page = pageNumber(sp.page);
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const notice = typeof sp.newsletter === "string" ? NOTICES[sp.newsletter] : undefined;

  const [list, categories] = await Promise.all([listPosts({ page, limit: PAGE_SIZE, q: q || undefined }), listCategories()]);
  const showFeatured = page === 1 && !q && list.data.length > 0;
  const featured = showFeatured ? (list.data.find((p) => p.featured) ?? list.data[0]) : null;
  const rest = featured ? list.data.filter((p) => p.id !== featured.id) : list.data;

  return (
    <BlogShell>
      <JsonLd
        data={[
          {
            "@type": "Blog",
            "@id": absoluteUrl("/blog#blog"),
            name: BLOG_NAME,
            description: DESCRIPTION,
            url: absoluteUrl("/blog"),
            publisher: { "@id": absoluteUrl("/#organization") },
          },
          itemListLd(list.data),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />

      <section>
        <div className={`${FRAME} ${PAD} pb-12 pt-28 md:pb-16 md:pt-36`}>
          {notice && (
            <p role="status" className="mb-8 border border-brand/40 bg-brand/10 px-4 py-3 text-[15px] text-white">
              {notice}
            </p>
          )}
          <div className={`mb-4 flex items-center gap-3 ${MONO_LABEL} text-[13px] text-white/55`}>
            <span className="flex-none">Blog · All insights</span>
            <span aria-hidden className="relative h-px min-w-5 flex-1 bg-white/[0.12]" />
          </div>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[760px]">
              <h1 className="text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[3.6rem]">
                Notes from the <span className="text-brand-light">hardware floor</span>
              </h1>
              <p className="mt-5 max-w-[600px] text-pretty text-[16px] leading-relaxed text-white/55 sm:text-[17px]">{DESCRIPTION}</p>
            </div>
            {/* A plain GET form: search works without JavaScript and results are shareable URLs. */}
            <form action="/blog" role="search" className="flex w-full items-center gap-2.5 border border-white/15 bg-white/[0.03] px-3.5 py-2.5 transition-colors focus-within:border-brand lg:w-[320px]">
              <Search className="h-4 w-4 flex-none text-white/40" aria-hidden />
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <input
                id="blog-search"
                name="q"
                defaultValue={q}
                placeholder="Search articles"
                className="w-full bg-transparent text-[14px] text-white outline-none placeholder:text-white/35"
              />
            </form>
          </div>

          {categories.length > 0 && (
            <nav aria-label="Categories" className="mt-10 flex flex-wrap gap-x-1 gap-y-2 border-b border-white/[0.08]">
              <Link href="/blog" aria-current={!q ? "page" : undefined} className={`-mb-px border-b px-3 pb-3 pt-1 ${MONO_LABEL} text-[12px] ${!q ? "border-brand text-white" : "border-transparent text-white/45 hover:text-white/80"}`}>
                All
              </Link>
              {categories.map((c) => (
                <Link key={c.id} href={`/blog/category/${c.slug}`} className={`-mb-px border-b border-transparent px-3 pb-3 pt-1 ${MONO_LABEL} text-[12px] text-white/45 hover:text-white/80`}>
                  {c.name}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      <section>
        <div className={`${FRAME} ${PAD} pb-24 md:pb-32`}>
          {q && (
            <p className={`mb-6 ${MONO_LABEL} text-white/55`}>
              {list.meta.total} result{list.meta.total === 1 ? "" : "s"} for “{q}” · <Link href="/blog" className="text-brand-light hover:underline">Clear</Link>
            </p>
          )}

          {featured && (
            <article className="group relative mb-6 grid border border-white/[0.1] bg-[#0d0d0e] transition-colors duration-300 ease-out hover:border-white/25 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
              <div className="relative aspect-[1.91/1] overflow-hidden border-b border-white/[0.1] bg-[#111] lg:border-b-0 lg:border-r">
                <CoverImage post={featured} priority sizes="(min-width: 1024px) 55vw, 100vw" className="transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                <span className={`mb-5 w-fit bg-brand px-2 py-1 ${MONO_LABEL} text-[10px] text-white`}>{featured.featured ? "Featured" : "Latest"}</span>
                <PostMeta post={featured} />
                <h2 className="mt-5 text-balance text-[26px] font-medium leading-[1.12] tracking-[-0.03em] sm:text-[32px]">
                  <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 focus:outline-none focus-visible:underline">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-4 text-pretty text-[15px] leading-relaxed text-white/55 sm:text-[16px]">{featured.excerpt}</p>
                <span className={`mt-auto inline-flex items-center gap-1.5 pt-6 ${MONO_LABEL} text-[12px] text-white/80 group-hover:text-brand-light`}>
                  Read article <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </div>
            </article>
          )}

          {rest.length > 0 ? (
            <PostGrid posts={rest} />
          ) : (
            !featured && (
              <div className={`border border-dashed border-white/15 p-10 text-center ${MONO_LABEL} text-[12px] text-white/45`}>
                {q ? "No articles match your search." : "Articles are on their way."}
              </div>
            )
          )}

          <Pagination meta={list.meta} basePath="/blog" query={q ? { q } : {}} />

          <div className="mt-16">
            <NewsletterForm source="blog-index" />
          </div>
        </div>
      </section>
    </BlogShell>
  );
}
