import type { Metadata } from "next";
import { SITE_NAME } from "./site";

interface PageMetaInput {
  /** Full title as shown in the tab, e.g. "Pricing | OpenPlan AI". */
  title: string;
  description: string;
  /** Path of this page; becomes its canonical URL. */
  path: string;
  /** Absolute or root-relative image URL; defaults to a generated card with the title. */
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article" | "profile";
  noindex?: boolean;
  /** Short label above the title on the generated card. */
  kicker?: string;
}

/** Default card for pages without their own image: /og?title=… (rendered by src/app/og/route.tsx). */
export function ogCardUrl(title: string, kicker?: string) {
  const params = new URLSearchParams({ title });
  if (kicker) params.set("kicker", kicker);
  return `/og?${params}`;
}

/**
 * Complete metadata for one page. Next merges metadata shallowly, so a page that sets openGraph must set all of
 * it; this keeps canonical, description, Open Graph and Twitter consistent everywhere.
 */
export function pageMetadata({ title, description, path, image, type = "website", noindex, kicker }: PageMetaInput): Metadata {
  const img = image ?? { url: ogCardUrl(title.replace(/\s*\|\s*OpenPlan.*$/, ""), kicker), width: 1200, height: 630 };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type, images: [img] },
    twitter: { card: "summary_large_image", title, description, images: [img.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
