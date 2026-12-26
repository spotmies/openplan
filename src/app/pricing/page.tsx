import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import JsonLd from "@/components/JsonLd";
import { softwareApplicationLd } from "@/lib/seo/site";
import PricingPageView from "@/views/PricingPage";

export const metadata: Metadata = pageMetadata({
  title: "OpenPlan AI pricing: per project, not per seat",
  description: "OpenPlan AI is priced per active project per month, with AI, storage and users included. Compare Free, Starter, Pro and Enterprise.",
  path: "/pricing",
});

export default function Page() {
  return (
    <>
      <JsonLd data={softwareApplicationLd()} />
      <PricingPageView />
    </>
  );
}
