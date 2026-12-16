import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import DroneView from "@/views/industries/Drone";

export const metadata: Metadata = pageMetadata({
  title: "OpenPlan for drone and UAV teams | OpenPlan",
  description: "Run drone and UAV hardware programs: fast iteration on BOMs, engineering changes, flight-test issues and suppliers.",
  path: "/industries/drone",
});

export default function Page() {
  return <DroneView />;
}
