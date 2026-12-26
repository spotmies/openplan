import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import AboutView from "@/views/About";

export const metadata: Metadata = pageMetadata({
  title: "About OpenPlan AI: the team and our mission",
  description: "OpenPlan AI builds the AI operations layer for hardware teams. Meet the team and why we started.",
  path: "/about",
});

export default function Page() {
  return <AboutView />;
}
