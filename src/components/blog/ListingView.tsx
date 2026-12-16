import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, itemListLd } from "@/lib/blog/jsonld";
import type { PostList } from "@/lib/blog/types";
import BlogShell from "./BlogShell";
import Pagination from "./Pagination";
import { PostGrid } from "./PostCard";
import { FRAME, MONO_LABEL, PAD } from "./ui";

/** Category, tag and author pages: a header, the posts, pagination. */
export default function ListingView({
  kicker,
  title,
  description,
  path,
  list,
  extraLd = [],
  aside,
}: {
  kicker: string;
  title: string;
  description?: string | null;
  path: string;
  list: PostList;
  extraLd?: Array<Record<string, unknown>>;
  aside?: ReactNode;
}) {
  return (
    <BlogShell>
      <JsonLd
        data={[
          itemListLd(list.data),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: title, path },
          ]),
          ...extraLd,
        ]}
      />
      <section>
        <div className={`${FRAME} ${PAD} pb-12 pt-28 md:pb-16 md:pt-36`}>
          <nav aria-label="Breadcrumb" className={`mb-8 ${MONO_LABEL} text-white/45`}>
            <Link href="/blog" className="hover:text-white">
              ← All articles
            </Link>
          </nav>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[760px]">
              <p className={`${MONO_LABEL} text-brand-light`}>{kicker}</p>
              <h1 className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-5xl">{title}</h1>
              {description && <p className="mt-5 max-w-[640px] text-pretty text-[17px] leading-relaxed text-white/60">{description}</p>}
            </div>
            {aside}
          </div>
        </div>
      </section>
      <section>
        <div className={`${FRAME} ${PAD} pb-24 md:pb-32`}>
          {list.data.length ? (
            <PostGrid posts={list.data} />
          ) : (
            <div className={`border border-dashed border-white/15 p-10 text-center ${MONO_LABEL} text-[12px] text-white/45`}>No articles here yet.</div>
          )}
          <Pagination meta={list.meta} basePath={path} />
        </div>
      </section>
    </BlogShell>
  );
}

export function pageNumber(raw: string | string[] | undefined) {
  const n = Number(Array.isArray(raw) ? raw[0] : raw);
  return Number.isInteger(n) && n > 1 ? n : 1;
}
