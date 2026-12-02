export const BOOKING_URL = "https://calendar.app.google/mTou9BLPDVWgPcMx7";

/**
 * Opens the external appointment booking page in a new tab after form submission.
 * Returns false if the browser blocked the popup.
 */
export const openBookingInNewTab = (): boolean => {
  const opened = window.open(BOOKING_URL, "_blank", "noopener,noreferrer");
  return opened !== null;
};
