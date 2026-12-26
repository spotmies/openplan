import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import WhoItsFor, { WHO } from "@/views/WhoItsFor";

export const metadata: Metadata = pageMetadata({ title: WHO.metaTitle, description: WHO.description, path: WHO.path });

export default function Page() {
  return <WhoItsFor />;
}
