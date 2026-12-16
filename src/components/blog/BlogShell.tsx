import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

/** Page chrome for every blog route: dark surface, site navigation, footer. */
export default function BlogShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white">
      <Navigation />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
