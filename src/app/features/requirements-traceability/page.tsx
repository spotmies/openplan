import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import FeaturePage from "@/views/product/FeaturePage";
import { TRACEABILITY_CONTENT as content } from "@/views/product/content";

export const metadata: Metadata = pageMetadata({ title: content.metaTitle, description: content.description, path: content.path, kicker: "Product" });

export default function Page() {
  return <FeaturePage c={content} />;
}
