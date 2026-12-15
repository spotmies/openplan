import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import SecurityPageView from "@/views/SecurityPage";

export const metadata: Metadata = pageMetadata({
  title: "Security | OpenPlan",
  description: "How OpenPlan protects customer data: per-organization encryption at rest, access controls and audit logging.",
  path: "/security",
});

export default function Page() {
  return <SecurityPageView />;
}
