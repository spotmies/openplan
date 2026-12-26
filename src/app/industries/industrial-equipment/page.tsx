import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import IndustrialEquipmentView from "@/views/industries/IndustrialEquipment";

export const metadata: Metadata = pageMetadata({
  title: "BOM software for industrial equipment makers | OpenPlan AI",
  description: "Keep industrial equipment BOMs, variants, engineering changes and service parts traceable across teams and suppliers.",
  path: "/industries/industrial-equipment",
});

export default function Page() {
  return <IndustrialEquipmentView />;
}
