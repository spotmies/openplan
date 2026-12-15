import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import WaitlistView from "@/views/Waitlist";

export const metadata: Metadata = pageMetadata({
  title: "Join the waitlist | OpenPlan",
  description: "Join the OpenPlan waitlist for early access, onboarding support and early-adopter pricing.",
  path: "/waitlist",
});

export default function Page() {
  return <WaitlistView />;
}
