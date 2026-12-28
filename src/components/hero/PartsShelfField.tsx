"use client";

import { useEffect, useRef } from "react";
import type { ShelfGlow } from "./shelfGlow";
import "./shelf.css";

/*
 * Hero background: the ShelfGlow canvas engine (see shelfGlow.ts), a pointer-following light
 * over hairline hardware shelves, with a pan-tilt camera that aims at the pointer.
 *
 * Decoration, so it waits: the engine loads once the page is idle, and phones get the still shelves only.
 */
export default function PartsShelfField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let glow: ShelfGlow | null = null;
    let gone = false;
    const load = async () => {
      const { ShelfGlow } = await import("./shelfGlow");
      if (!gone) glow = new ShelfGlow(el, window.matchMedia("(max-width: 767px)").matches);
    };
    // Safari has no requestIdleCallback
    const idle = typeof window.requestIdleCallback === "function";
    const id = idle ? window.requestIdleCallback(load, { timeout: 2000 }) : window.setTimeout(load, 300);
    return () => {
      gone = true;
      if (idle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
      glow?.destroy();
    };
  }, []);
  return <div ref={ref} aria-hidden className={`shelf-glow ${className}`} />;
}
