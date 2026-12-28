import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import SecurityPageView from "@/views/SecurityPage";

export const metadata: Metadata = pageMetadata({
  title: "OpenPlan AI security: encryption and access control",
  description: "How OpenPlan AI protects customer data: per-organization encryption at rest, access controls and audit logging.",
  path: "/security",
});

export default function Page() {
  return <SecurityPageView />;
}
