// The visitor's choice about analytics cookies, kept in this browser.

export type AnalyticsConsent = "granted" | "denied";

const STORAGE_KEY = "openplan.analyticsConsent";
const CHANGE_EVENT = "openplan:consent-change";
export const OPEN_COOKIE_SETTINGS_EVENT = "openplan:cookie-settings";

// Used when the browser blocks storage, so the banner can still be answered for this visit.
let fallback: AnalyticsConsent | null = null;

export function readConsent(): AnalyticsConsent | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : fallback;
  } catch {
    return fallback;
  }
}

export function saveConsent(value: AnalyticsConsent) {
  fallback = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage blocked: the choice lasts until the page is closed.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Calls back when the choice changes, in this tab or another one. */
export function subscribeConsent(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
}
