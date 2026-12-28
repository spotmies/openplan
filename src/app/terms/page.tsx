import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import TermsPageView from "@/views/TermsPage";

export const metadata: Metadata = pageMetadata({
  title: "Terms of use for the website and platform | OpenPlan AI",
  description: "The terms that govern use of the OpenPlan AI website and platform.",
  path: "/terms",
});

export default function Page() {
  return <TermsPageView />;
}
