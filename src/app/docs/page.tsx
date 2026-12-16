import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import DocsView from "@/views/Docs";

export const metadata: Metadata = pageMetadata({
  title: "Docs | OpenPlan",
  description: "OpenPlan documentation: getting started, core concepts, API reference, configuration and tutorials.",
  path: "/docs",
});

export default function Page() {
  return <DocsView />;
}
