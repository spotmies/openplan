/** The site's public origin, used for canonical URLs, JSON-LD, RSS and the sitemap. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.openplanai.com").replace(/\/$/, "");

/** The backend's public API base, e.g. https://api.example.com/api/v1. Server-side only. */
export const BLOG_API_URL = (process.env.BLOG_API_URL || "").replace(/\/$/, "");

/** Shared with the backend (its BLOG_SITE_SECRET). Never sent to the browser. */
export const BLOG_SITE_SECRET = process.env.BLOG_SITE_SECRET || "";

/** How long cached blog data may be served before a background refresh (the backend also revalidates on publish). */
export const BLOG_REVALIDATE_SECONDS = 3600;

export const BLOG_NAME = "OpenPlan AI Blog";

/**
 * Hosts whose images next/image may optimize: the API's own host. Anything else (or no API configured) is
 * rendered unoptimized rather than failing the page.
 */
export function isOptimizableImage(url: string): boolean {
  if (!BLOG_API_URL) return false;
  try {
    const api = new URL(BLOG_API_URL);
    // Next 16 refuses to optimize images from local addresses, so a local backend's photos load as-is.
    if (/^(localhost|127\.|\[::1\]|0\.0\.0\.0)/.test(api.hostname)) return false;
    return new URL(url).host === api.host;
  } catch {
    return false;
  }
}

export const blogTags = {
  all: "blog",
  post: (slug: string) => `blog:post:${slug}`,
  category: (slug: string) => `blog:category:${slug}`,
  tag: (slug: string) => `blog:tag:${slug}`,
  author: (slug: string) => `blog:author:${slug}`,
};

export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * A `serve:blog/...` reference from post content → its public URL. Same format the backend's absoluteFileUrl()
 * uses for public keys; assumes BLOG_API_URL is the API's public base (PUBLIC_API_URL on the backend).
 */
export function mediaUrl(fileRef: string | null | undefined): string {
  if (!fileRef) return "";
  if (!fileRef.startsWith("serve:")) return fileRef;
  return `${BLOG_API_URL}/uploads/serve/${encodeURIComponent(fileRef.slice("serve:".length))}`;
}
