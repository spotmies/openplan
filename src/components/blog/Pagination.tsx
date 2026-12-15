import Link from "next/link";
import type { PageMeta } from "@/lib/blog/types";
import { MONO_LABEL } from "./ui";

/** Real links (crawlable), not buttons. Page 1 is the bare URL so it has one canonical address. */
export default function Pagination({ meta, basePath, query = {} }: { meta: PageMeta; basePath: string; query?: Record<string, string> }) {
  if (meta.totalPages <= 1) return null;
  const href = (page: number) => {
    const params = new URLSearchParams(query);
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };
  const cls = `inline-flex h-10 items-center border border-white/15 px-4 ${MONO_LABEL} text-white/70 transition-colors hover:border-white/40 hover:text-white`;
  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-between gap-4">
      {meta.hasPrevPage ? (
        <Link href={href(meta.page - 1)} rel="prev" className={cls}>
          ← Newer
        </Link>
      ) : (
        <span />
      )}
      <span className={`${MONO_LABEL} text-white/40`}>
        Page {meta.page} of {meta.totalPages}
      </span>
      {meta.hasNextPage ? (
        <Link href={href(meta.page + 1)} rel="next" className={cls}>
          Older →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
