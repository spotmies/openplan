"use client";

import { lazy, memo, Suspense, type ComponentType } from "react";

/** Resolves once the section's wrapper is within about half a screen of the viewport (at once on the server). */
function near(name: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  return new Promise((resolve) => {
    let tries = 0;
    const look = () => {
      const el = document.querySelector(`[data-section="${name}"]`);
      if (!el) {
        // after a client-side navigation the wrapper is not in the page yet
        if (tries++ > 120) resolve();
        else requestAnimationFrame(look);
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          resolve();
        },
        { rootMargin: "60% 0px" },
      );
      io.observe(el);
    };
    look();
  });
}

/**
 * A below-the-fold section that is in the server HTML (so search engines and readers get it straight away) but
 * hydrates only when the reader gets near it. Hydrating the whole home page at once blocked phones for seconds.
 *
 * Memoised on purpose: if the parent re-rendered a section that is still waiting, React would throw its server
 * HTML away. Pass props that keep their identity.
 */
export function lazySection<P extends object>(name: string, load: () => Promise<{ default: ComponentType<P> }>) {
  const Section = lazy(async () => {
    await near(name);
    return load();
  }) as unknown as ComponentType<P>;
  return memo(function LazySection(props: P) {
    return (
      <div data-section={name}>
        <Suspense fallback={null}>
          <Section {...props} />
        </Suspense>
      </div>
    );
  });
}
