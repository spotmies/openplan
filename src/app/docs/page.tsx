import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import DocsView from "@/views/Docs";

export const metadata: Metadata = pageMetadata({
  title: "OpenPlan AI documentation and guides",
  description: "OpenPlan AI documentation: getting started, core concepts, API reference, configuration and tutorials.",
  path: "/docs",
  // Not written yet: kept out of search, the sitemap, llms.txt and the site menus until it is.
  noindex: true,
});

export default function Page() {
  return <DocsView />;
}
