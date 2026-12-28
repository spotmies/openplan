import type { ReactNode } from "react";

/**
 * First-screen content: visible in the server HTML and eased in with CSS (.hero-rise), so the page's main text
 * never waits for JavaScript. BlurReveal is for everything further down.
 */
export default function Rise({ delay = 0, className = "", children }: { delay?: number; className?: string; children: ReactNode }) {
  return (
    <div className={`hero-rise ${className}`} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
