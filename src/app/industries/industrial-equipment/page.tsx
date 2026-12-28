import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, webPageLd } from "@/lib/blog/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import IndustrialEquipmentView from "@/views/industries/IndustrialEquipment";

const page = {
  title: "BOM software for industrial equipment makers | OpenPlan AI",
  description: "Keep industrial equipment BOMs, variants, engineering changes and service parts traceable across teams and suppliers.",
  path: "/industries/industrial-equipment",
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
            { name: "Industrial equipment", path: page.path },
          ]),
        ]}
      />
      <IndustrialEquipmentView />
    </>
  );
}
