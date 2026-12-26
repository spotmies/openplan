import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import DroneView from "@/views/industries/Drone";

export const metadata: Metadata = pageMetadata({
  title: "BOM and change management for drone teams | OpenPlan AI",
  description: "Run drone and UAV hardware programs: fast iteration on BOMs, engineering changes, flight-test issues and suppliers.",
  path: "/industries/drone",
});

export default function Page() {
  return <DroneView />;
}
