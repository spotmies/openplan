import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TEST_PAGES_ENABLED } from "@/lib/testPages";
import RoverClient from "./RoverClient";

export const metadata: Metadata = {
  title: "Rover anatomy | OpenPlan AI",
  robots: { index: false, follow: false },
};

export default function Page() {
  if (!TEST_PAGES_ENABLED) notFound();
  return <RoverClient />;
}
