"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";

const screens = () => import("@/components/workflow/AssistantScreens");
const SCREENS = {
  bom: lazy(() => screens().then((m) => ({ default: m.BomScreen }))),
  eco: lazy(() => screens().then((m) => ({ default: m.EcoScreen }))),
  requirements: lazy(() => screens().then((m) => ({ default: m.RequirementsScreen }))),
};
export type ProductScreenKey = keyof typeof SCREENS;

/** The home page's self-playing product screen, loaded when it comes near and playing only while on screen. */
export default function ProductScreen({ screen, caption }: { screen: ProductScreenKey; caption: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => {
      setOnScreen(e.isIntersecting);
      if (e.isIntersecting) setNear(true);
    });
    io.observe(el);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  const Screen = SCREENS[screen];
  return (
    <figure className="m-0 mt-[clamp(44px,6vw,80px)]">
      <div
        ref={ref}
        aria-hidden
        className="aspect-[560/780] w-full overflow-hidden rounded-[10px] bg-[#0c0c0d] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] lg:aspect-[1200/750]"
      >
        {near && (
          <Suspense fallback={null}>
            <Screen active={onScreen} step={null} compact={compact} />
          </Suspense>
        )}
      </div>
      <figcaption className="mt-3.5 font-mono text-[12px] leading-[1.5] text-neutral-500">{caption}</figcaption>
    </figure>
  );
}
