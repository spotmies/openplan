import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import PrivacyPageView from "@/views/PrivacyPage";

export const metadata: Metadata = pageMetadata({
  title: "Data Privacy Notice | OpenPlan AI",
  description: "How OpenPlan AI collects, uses and protects personal data, and the choices and rights you have.",
  path: "/privacy",
});

export default function Page() {
  return <PrivacyPageView />;
}
