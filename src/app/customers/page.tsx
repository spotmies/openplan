import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import CustomersView from "@/views/Customers";

export const metadata: Metadata = pageMetadata({
  title: "Customers | OpenPlan",
  description: "How hardware teams use OpenPlan to keep BOMs, engineering changes and schedules in one place.",
  path: "/customers",
});

export default function Page() {
  return <CustomersView />;
}
