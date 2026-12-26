import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import WaitlistView from "@/views/Waitlist";

export const metadata: Metadata = pageMetadata({
  title: "Join the OpenPlan AI waitlist for hardware teams",
  description: "Join the OpenPlan AI waitlist for early access, onboarding support and early-adopter pricing.",
  path: "/waitlist",
});

export default function Page() {
  return <WaitlistView />;
}
