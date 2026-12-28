"use client";

import { lazy, memo, startTransition, Suspense, useEffect, useRef, useState, useSyncExternalStore, type ComponentType } from "react";

const never = () => () => {};
/** True only while React is taking over HTML that came from the server. */
const useIsHydrating = () =>
  useSyncExternalStore(
    never,
    () => false,
    () => true,
  );

/** Tells React to leave the element's existing children alone. */
const KEEP_SERVER_HTML = { __html: "" };

/**
 * A below-the-fold section whose HTML is in the page from the start, but whose code loads and runs only when the
 * reader gets near it. Starting the whole home page at once blocked phones for seconds.
 *
 * There is no Suspense boundary on the server on purpose: React moves large boundaries into hidden blocks at the
 * end of the page, where readers without JavaScript (many AI crawlers) don't see the text. Instead the first
 * client render keeps the server HTML untouched, and the live section replaces it, off screen, once its code is in.
 *
 * Memoised so a parent re-render doesn't re-render every section.
 */
export function lazySection<P extends object>(name: string, load: () => Promise<{ default: ComponentType<P> }>) {
  const Section = lazy(load) as unknown as ComponentType<P>;
  // Rendered directly once loaded: even a loaded lazy() component shows its (empty) fallback for a moment.
  let Loaded: ComponentType<P> | null = null;

  return memo(function LazySection(props: P) {
    const ref = useRef<HTMLDivElement>(null);
    const hydrating = useIsHydrating();
    // Reached by a link inside the site: there is no server HTML to keep, so render straight away.
    const [live, setLive] = useState(!hydrating);

    useEffect(() => {
      const el = ref.current;
      if (live || !el) return;
      let gone = false;
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          // Load the code first, so the server HTML stays up until the live section can take its place.
          load().then(
            (m) => {
              Loaded = m.default;
              if (!gone) startTransition(() => setLive(true));
            },
            () => {}, // offline or a stale build: the server HTML stays readable
          );
        },
        { rootMargin: "60% 0px" },
      );
      io.observe(el);
      return () => {
        gone = true;
        io.disconnect();
      };
    }, [live]);

    if (typeof window === "undefined") {
      return (
        <div data-section={name}>
          <Section {...props} />
        </div>
      );
    }
    if (!live) return <div ref={ref} data-section={name} suppressHydrationWarning dangerouslySetInnerHTML={KEEP_SERVER_HTML} />;
    return (
      <div ref={ref} data-section={name}>
        {Loaded ? (
          <Loaded {...props} />
        ) : (
          <Suspense fallback={null}>
            <Section {...props} />
          </Suspense>
        )}
      </div>
    );
  });
}
