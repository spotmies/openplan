"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { OPEN_COOKIE_SETTINGS_EVENT, readConsent, saveConsent, subscribeConsent, type AnalyticsConsent } from "@/lib/consent";

const GA_ID = "G-8Z892GP5SK";
// The app (app.openplanai.com) has its own analytics property and shares the `_ga` cookie with this site.
const APP_GA_COOKIE = "_ga_PQEQRP4K01";

const BUTTON =
  "border border-white/30 px-4 py-2.5 font-mono text-[12px] uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d6bff]";

/** Removes this site's analytics cookies. */
function removeAnalyticsCookies() {
  const names = document.cookie.split(";").map((c) => c.split("=")[0].trim());
  // `_ga` stays if the app is using it: that was accepted separately, inside the app.
  const targets = names.filter((n) => n === `_ga_${GA_ID.slice(2)}` || (n === "_ga" && !names.includes(APP_GA_COOKIE)));
  const parts = window.location.hostname.split(".");
  // A cookie is only removed when the domain matches the one it was set on, so try each level.
  const domains = ["", window.location.hostname, ...parts.slice(0, -1).map((_, i) => `.${parts.slice(i).join(".")}`)];
  for (const name of targets) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

/**
 * Cookie banner and Google Analytics. Analytics is loaded only after the visitor clicks Accept
 * (DPDP s.6: consent by a clear action, and as easy to withdraw as to give).
 */
export default function CookieConsent() {
  // undefined = not known yet (server render), so nothing flashes before the saved choice is read.
  const consent = useSyncExternalStore<AnalyticsConsent | null | undefined>(subscribeConsent, readConsent, () => undefined);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const open = () => setSettingsOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, open);
  }, []);

  useEffect(() => {
    if (consent === undefined) return;
    // Google's own off switch; it also stops a script that is already loaded after consent is withdrawn.
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = consent !== "granted";
    if (consent !== "granted") removeAnalyticsCookies();
  }, [consent]);

  const choose = (value: AnalyticsConsent) => {
    saveConsent(value);
    setSettingsOpen(false);
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        </>
      )}

      {(consent === null || (settingsOpen && consent !== undefined)) && (
        <section
          aria-label="Cookie choice"
          className="fixed inset-x-3 bottom-3 z-[90] border border-white/[0.14] bg-[#0A0A0B] p-5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:left-5 sm:right-auto sm:bottom-5 sm:max-w-[440px]"
        >
          <div className="flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-white/70">
            <span aria-hidden className="h-[7px] w-[7px] bg-[#3d6bff]" />
            Cookies
          </div>
          <p className="m-0 mt-3 text-[14px] leading-[1.6] text-white/70">
            We use Google Analytics cookies to understand how this website is used, only if you accept. Read our{" "}
            <Link href="/privacy" className="text-white underline decoration-white/40 underline-offset-4">
              Privacy Notice
            </Link>
            .
          </p>
          {settingsOpen && consent && (
            <p className="m-0 mt-2 text-[13px] text-white/55">Analytics is currently {consent === "granted" ? "on" : "off"}.</p>
          )}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" className={BUTTON} onClick={() => choose("denied")}>
              Reject
            </button>
            <button type="button" className={BUTTON} onClick={() => choose("granted")}>
              Accept
            </button>
          </div>
        </section>
      )}
    </>
  );
}
