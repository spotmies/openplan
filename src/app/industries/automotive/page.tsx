import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, webPageLd } from "@/lib/blog/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import AutomotiveView from "@/views/industries/Automotive";

const page = {
  title: "BOM and ECO software for automotive teams | OpenPlan AI",
  description: "Manage automotive BOMs, engineering change orders, traceability and supplier programs in one AI-assisted workspace.",
  path: "/industries/automotive",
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
            { name: "Automotive", path: page.path },
          ]),
        ]}
      />
      <AutomotiveView />
    </>
  );
}
