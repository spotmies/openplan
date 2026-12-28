import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, webPageLd } from "@/lib/blog/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import MedTechView from "@/views/industries/MedTech";

const page = {
  title: "BOM and design control software for medtech | OpenPlan AI",
  description: "Design-controlled medical device development: requirements traceability, BOMs and engineering change records your QMS can rely on.",
  path: "/industries/medtech",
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
            { name: "MedTech", path: page.path },
          ]),
        ]}
      />
      <MedTechView />
    </>
  );
}
