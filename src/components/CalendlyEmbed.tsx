import React, { useState } from "react";

export const BOOKING_URL = "https://calendar.app.google/mTou9BLPDVWgPcMx7";
export const BOOKING_EMBED_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ17KbQvYzxWBMVZe6cVxtQF7eB9Y2EkDRsdKIPEDKmNbe-cw5gZlBU2evLZIB3DjEg3XwADAs5t?gv=true";

interface CalendlyEmbedProps {
  url: string;
  embedUrl?: string;
  prefill?: {
    name?: string;
    email?: string;
  };
  className?: string;
}

/**
 * Inline appointment scheduler rendered as a plain iframe so it loads reliably
 * without relying on third-party widget scripts.
 */
const CalendlyEmbed: React.FC<CalendlyEmbedProps> = ({
  url,
  embedUrl,
  prefill,
  className,
}) => {
  const [loaded, setLoaded] = useState(false);

  let iframeSrc = embedUrl ?? url;
  if (!embedUrl && url.includes("calendly.com")) {
    const params = new URLSearchParams({
      embed_type: "Inline",
      hide_gdpr_banner: "1",
    });
    if (typeof window !== "undefined") params.set("embed_domain", window.location.hostname);
    if (prefill?.name) params.set("name", prefill.name);
    if (prefill?.email) params.set("email", prefill.email);
    iframeSrc = `${url}?${params.toString()}`;
  }

  return (
    <div className={`relative mx-auto w-full max-w-[640px] ${className ?? ""}`}>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center rounded-md bg-white/[0.04] text-sm text-muted-foreground">
          Loading calendar…
        </div>
      )}
      <iframe
        src={iframeSrc}
        title="Schedule a meeting"
        loading="eager"
        onLoad={() => setLoaded(true)}
        className="block h-[560px] w-full rounded-md border-0 bg-white sm:h-[600px]"
      />
      <a href={url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-muted-foreground underline">
        Open in a new tab
      </a>
    </div>
  );
};

export default CalendlyEmbed;
