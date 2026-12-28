import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, webPageLd } from "@/lib/blog/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import DroneView from "@/views/industries/Drone";

const page = {
  title: "BOM and change management for drone teams | OpenPlan AI",
  description: "Run drone and UAV hardware programs: fast iteration on BOMs, engineering changes, flight-test issues and suppliers.",
  path: "/industries/drone",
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
            { name: "Drones", path: page.path },
          ]),
        ]}
      />
      <DroneView />
    </>
  );
}
