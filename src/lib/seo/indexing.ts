import { SITE_URL } from "@/lib/blog/config";

/** The one host search engines may index: www.openplanai.com in production (from NEXT_PUBLIC_SITE_URL). */
export const CANONICAL_HOST = new URL(SITE_URL).host.toLowerCase();

/**
 * True only for the canonical host. QA (openplan-qa.vercel.app), Vercel previews and localhost all serve a
 * full copy of the site; letting Google index them would split rankings across duplicate pages.
 * Decided by host rather than VERCEL_ENV because the QA site may be its own "production" project.
 */
export function isIndexableHost(host: string | null | undefined): boolean {
  if (!host) return false;
  return host.toLowerCase().replace(/:\d+$/, "") === CANONICAL_HOST;
}
