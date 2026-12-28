import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import ContactView from "@/views/Contact";

export const metadata: Metadata = pageMetadata({
  title: "Contact OpenPlan AI: talk to us or book a demo",
  description: "Talk to the OpenPlan AI team about BOM management, engineering changes and running hardware programs with AI.",
  path: "/contact",
});

export default function Page() {
  return <ContactView />;
}
