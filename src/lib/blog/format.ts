export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

/** "Updated" is shown only when the content changed meaningfully after first publication (a day or more later). */
export function wasUpdated(publishedAt: string | null, contentUpdatedAt: string | null): boolean {
  if (!publishedAt || !contentUpdatedAt) return false;
  return new Date(contentUpdatedAt).getTime() - new Date(publishedAt).getTime() > 24 * 3600 * 1000;
}
