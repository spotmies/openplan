import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import AboutView from "@/views/About";

export const metadata: Metadata = pageMetadata({
  title: "About | OpenPlan",
  description: "OpenPlan builds the AI operations layer for hardware teams. Meet the team and why we started.",
  path: "/about",
});

export default function Page() {
  return <AboutView />;
}
