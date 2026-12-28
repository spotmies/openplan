import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, webPageLd } from "@/lib/blog/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import ConsumerElectronicsView from "@/views/industries/ConsumerElectronics";

const page = {
  title: "BOM software for consumer electronics teams | OpenPlan AI",
  description: "Ship consumer electronics on schedule: BOMs, revisions, engineering changes and contract-manufacturer handoffs in one place.",
  path: "/industries/consumer-electronics",
};

export const metadata: Metadata = pageMetadata(page);

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageLd(page),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Consumer electronics", path: page.path },
          ]),
        ]}
      />
      <ConsumerElectronicsView />
    </>
  );
}
