import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import ConsumerElectronicsView from "@/views/industries/ConsumerElectronics";

export const metadata: Metadata = pageMetadata({
  title: "BOM software for consumer electronics teams | OpenPlan AI",
  description: "Ship consumer electronics on schedule: BOMs, revisions, engineering changes and contract-manufacturer handoffs in one place.",
  path: "/industries/consumer-electronics",
});

export default function Page() {
  return <ConsumerElectronicsView />;
}
