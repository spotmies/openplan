import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import MedTechView from "@/views/industries/MedTech";

export const metadata: Metadata = pageMetadata({
  title: "OpenPlan for medical device teams | OpenPlan",
  description: "Design-controlled medical device development: requirements traceability, BOMs and engineering change records your QMS can rely on.",
  path: "/industries/medtech",
});

export default function Page() {
  return <MedTechView />;
}
