import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import AutomotiveView from "@/views/industries/Automotive";

export const metadata: Metadata = pageMetadata({
  title: "OpenPlan for automotive hardware teams | OpenPlan",
  description: "Manage automotive BOMs, engineering change orders, traceability and supplier programs in one AI-assisted workspace.",
  path: "/industries/automotive",
});

export default function Page() {
  return <AutomotiveView />;
}
