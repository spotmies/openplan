"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { MONO_LABEL } from "./ui";

/** Plain share links (no third-party scripts) plus copy-link. */
export default function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const btn = `inline-flex h-9 items-center gap-2 border border-white/15 px-3 ${MONO_LABEL} text-white/70 transition-colors hover:border-white/40 hover:text-white`;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`${MONO_LABEL} mr-2 text-white/40`}>Share</span>
      <a className={btn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
      <a className={btn} href={`https://x.com/intent/post?url=${u}&text=${t}`} target="_blank" rel="noopener noreferrer">
        X
      </a>
      <button
        type="button"
        className={btn}
        onClick={() =>
          navigator.clipboard?.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          })
        }
      >
        {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Link2 className="h-3.5 w-3.5" aria-hidden />}
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
