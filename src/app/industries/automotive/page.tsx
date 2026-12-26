import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import AutomotiveView from "@/views/industries/Automotive";

export const metadata: Metadata = pageMetadata({
  title: "BOM and ECO software for automotive teams | OpenPlan AI",
  description: "Manage automotive BOMs, engineering change orders, traceability and supplier programs in one AI-assisted workspace.",
  path: "/industries/automotive",
});

export default function Page() {
  return <AutomotiveView />;
}
