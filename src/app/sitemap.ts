import type { MetadataRoute } from "next";
import { getSitemap } from "@/lib/blog/api";
import { SITE_URL } from "@/lib/blog/config";
import { STATIC_ROUTES } from "@/lib/seo/staticRoutes";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path === "/" ? "" : r.path}`,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  // If the API is down the static pages are still listed; blog URLs return on the next refresh.
  const blog = await getSitemap();
  if (!blog) return pages;

  return [
    ...pages,
    ...blog.posts
      .filter((p) => !p.noindex)
      .map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updatedAt, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...blog.categories.map((c) => ({ url: `${SITE_URL}/blog/category/${c.slug}`, lastModified: c.updatedAt, priority: 0.5 })),
    ...blog.authors.map((a) => ({ url: `${SITE_URL}/blog/author/${a.slug}`, lastModified: a.updatedAt, priority: 0.4 })),
  ];
}
