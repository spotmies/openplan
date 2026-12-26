import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TEST_PAGES_ENABLED } from "@/lib/testPages";
import TestVideoView from "@/views/TestVideo";

export const metadata: Metadata = {
  title: "Test video | OpenPlan AI",
  robots: { index: false, follow: false },
};

export default function Page() {
  if (!TEST_PAGES_ENABLED) notFound();
  return <TestVideoView />;
}
