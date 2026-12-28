/**
 * Server-side reads of the public blog API. Every response is cached by Next and tagged; the backend calls
 * /api/revalidate with those tags on publish/edit/unpublish, and the hourly revalidate is the fallback.
 *
 * Errors: a 404 becomes null (the page calls notFound()); anything else is logged and, for lists, degrades to
 * empty so a backend outage never takes the marketing site down.
 */
import { BLOG_API_URL, BLOG_REVALIDATE_SECONDS, BLOG_SITE_SECRET, blogTags, mediaUrl } from "./config";
import type { BlogAuthor, BlogCategory, BlogPost, BlogPostSummary, BlogSitemap, BlogTag, PostList } from "./types";

/** Thrown when BLOG_API_URL is missing: the blog simply shows as empty, it is not an outage. */
class BlogNotConfigured extends Error {}

class BlogApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function get<T>(path: string, tags: string[], init: RequestInit = {}): Promise<T> {
  if (!BLOG_API_URL) throw new BlogNotConfigured("BLOG_API_URL is not set");
  const res = await fetch(`${BLOG_API_URL}${path}`, {
    ...init,
    headers: { Accept: "application/json", ...(init.headers ?? {}) },
    ...(init.cache === "no-store" ? {} : { next: { revalidate: BLOG_REVALIDATE_SECONDS, tags: [blogTags.all, ...tags] } }),
  });
  if (!res.ok) throw new BlogApiError(`Blog API ${res.status} for ${path}`, res.status);
  const body = withLocalUrls((await res.json()) as { success: boolean; data: T; meta?: unknown });
  return (body.meta ? { data: body.data, meta: body.meta } : body.data) as T;
}

/**
 * Rebuild every media link from its `serve:` reference with BLOG_API_URL (as the app's resolveFileUrl does), so
 * images always come from the API this site reads, whatever PUBLIC_API_URL the backend was started with.
 */
function withLocalUrls<T>(value: T): T {
  if (Array.isArray(value)) return value.map(withLocalUrls) as T;
  if (!value || typeof value !== "object") return value;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) out[k] = withLocalUrls(v);
  if (typeof out.fileRef === "string" && out.fileRef.startsWith("serve:")) out.url = mediaUrl(out.fileRef);
  return out as T;
}

async function orNull<T>(p: Promise<T>): Promise<T | null> {
  try {
    return await p;
  } catch (err) {
    if (err instanceof BlogApiError && err.status === 404) return null;
    if (err instanceof BlogNotConfigured) {
      logFailure("read", err);
      return null;
    }
    throw err;
  }
}

const EMPTY_LIST: PostList = {
  data: [],
  meta: { page: 1, limit: 12, total: 0, totalPages: 0, hasNextPage: false, hasPrevPage: false },
};

let warnedNotConfigured = false;

/**
 * A missing BLOG_API_URL is a setup state, not a failure: warn once and show an empty blog. Real failures are
 * errors in production (for monitoring) but warnings in development, so a stopped local backend doesn't raise the
 * dev error overlay on every page.
 */
function logFailure(what: string, err: unknown) {
  if (err instanceof BlogNotConfigured) {
    if (!warnedNotConfigured) {
      warnedNotConfigured = true;
      console.warn("[blog] BLOG_API_URL is not set; the blog will show no posts. See .env.example.");
    }
    return;
  }
  const message = err instanceof Error ? err.message : String(err);
  if (process.env.NODE_ENV === "production") console.error(`[blog] ${what} failed:`, message);
  else console.warn(`[blog] ${what} failed:`, message);
}

export interface ListQuery {
  page?: number;
  limit?: number;
  category?: string;
  tag?: string;
  author?: string;
  q?: string;
  featured?: boolean;
}

export async function listPosts(query: ListQuery = {}): Promise<PostList> {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) if (v !== undefined && v !== "") params.set(k, String(v));
  const tags = [
    query.category && blogTags.category(query.category),
    query.tag && blogTags.tag(query.tag),
    query.author && blogTags.author(query.author),
  ].filter(Boolean) as string[];
  try {
    return await get<PostList>(`/blog/posts?${params}`, tags);
  } catch (err) {
    logFailure("listPosts", err);
    return EMPTY_LIST;
  }
}

/** The post, `{ redirectTo }` for a renamed slug, or null. */
export async function getPost(slug: string): Promise<BlogPost | { redirectTo: string } | null> {
  return orNull(get<BlogPost | { redirectTo: string }>(`/blog/posts/${encodeURIComponent(slug)}`, [blogTags.post(slug)]));
}

export async function getRelatedPosts(slug: string): Promise<BlogPostSummary[]> {
  try {
    return await get<BlogPostSummary[]>(`/blog/posts/${encodeURIComponent(slug)}/related`, [blogTags.post(slug)]);
  } catch (err) {
    logFailure("getRelatedPosts", err);
    return [];
  }
}

/** The newest posts other than the one being read. */
export async function getRecentPosts(excludeId: string, limit = 4): Promise<BlogPostSummary[]> {
  const { data } = await listPosts({ limit: limit + 1 });
  return data.filter((p) => p.id !== excludeId).slice(0, limit);
}

export async function listCategories(): Promise<BlogCategory[]> {
  try {
    return await get<BlogCategory[]>("/blog/categories", []);
  } catch (err) {
    logFailure("listCategories", err);
    return [];
  }
}

export const getCategory = (slug: string) =>
  orNull(get<BlogCategory>(`/blog/categories/${encodeURIComponent(slug)}`, [blogTags.category(slug)]));
export const getTag = (slug: string) => orNull(get<BlogTag>(`/blog/tags/${encodeURIComponent(slug)}`, [blogTags.tag(slug)]));
export const getAuthor = (slug: string) =>
  orNull(get<BlogAuthor>(`/blog/authors/${encodeURIComponent(slug)}`, [blogTags.author(slug)]));

export async function getSitemap(): Promise<BlogSitemap | null> {
  try {
    return await get<BlogSitemap>("/blog/sitemap", []);
  } catch (err) {
    logFailure("getSitemap", err);
    return null;
  }
}

/** A draft, for the preview page. Never cached. Needs the site secret and the signed token. */
export async function getPreviewPost(id: string, token: string): Promise<BlogPost | null> {
  if (!BLOG_SITE_SECRET) return null;
  return orNull(
    get<BlogPost>(`/blog/preview/${encodeURIComponent(id)}?token=${encodeURIComponent(token)}`, [], {
      cache: "no-store",
      headers: { "x-blog-site-secret": BLOG_SITE_SECRET },
    }),
  );
}
