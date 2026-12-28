import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter_Tight } from "next/font/google";
import Providers from "@/components/Providers";
import CookieConsent from "@/components/CookieConsent";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/blog/config";
import { ogCardUrl } from "@/lib/seo/metadata";
import { SITE_META_DESCRIPTION, SITE_NAME, organizationLd, websiteLd } from "@/lib/seo/site";
import "./globals.css";

// Display/text face: Inter Tight (tight, premium grotesk). Mono: Geist Mono for labels and buttons.
const sans = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

// Site-wide defaults only. No canonical here: each page sets its own (a root canonical of "/" would tell
// search engines every page is a copy of the home page). Pages use pageMetadata() from lib/seo/metadata.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "OpenPlan AI: BOMs, ECOs and requirements for hardware",
  description: SITE_META_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "OpenPlan AI" }],
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: ogCardUrl("The AI ops platform for hardware teams"), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@openplanai",
  },
  icons: {
    icon: [
      { url: "/favicon-light.svg?v=2", type: "image/svg+xml", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.svg?v=2", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior="smooth": keep CSS smooth scrolling for in-page links, but let Next.js
    // jump instantly to the top on route changes (Next 16 no longer does this by default).
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        {/* Without JavaScript nothing scrolls into view, so show what would have faded in. */}
        <noscript>
          <style>{`[style*="opacity:0"],.ops-reveal{opacity:1!important;filter:none!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Providers>{children}</Providers>
        {/* Cookie banner; analytics loads only after Accept. */}
        <CookieConsent />
      </body>
    </html>
  );
}
