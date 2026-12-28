import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import CompareSpreadsheetsPlm, { COMPARE } from "@/views/product/CompareSpreadsheetsPlm";

export const metadata: Metadata = pageMetadata({ title: COMPARE.metaTitle, description: COMPARE.description, path: COMPARE.path, kicker: "Compare" });

export default function Page() {
  return <CompareSpreadsheetsPlm />;
}
