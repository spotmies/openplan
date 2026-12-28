import React, { memo, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

export type Logo = {
  src: string;
  alt: string;
  /** The file's own size, so the browser can reserve its space. */
  width: number;
  height: number;
  href?: string;
  /** Optional wordmark rendered next to icon-only logos */
  label?: string;
  className?: string;
};

/**
 * Endless horizontal strip: the children twice, sliding by exactly one copy. A CSS animation, so it runs on the
 * compositor; driving it from JavaScript kept the main thread busy on every frame, even off screen.
 */
const InfiniteSlider = memo(function InfiniteSlider({ children, gap, duration }: { children: React.ReactNode; gap: number; duration: number }) {
  return (
    <div className="overflow-hidden">
      <div className="logo-marquee flex w-max items-center" style={{ gap, "--gap": `${gap}px`, animationDuration: `${duration}s` } as CSSProperties}>
        {children}
        {children}
      </div>
    </div>
  );
});

type Tone = "dark" | "light";

const LogoItem = memo(function LogoItem({ logo, tone }: { logo: Logo; tone: Tone }) {
  const content = (
    <span className="group flex shrink-0 items-center gap-2 opacity-60 transition-opacity duration-300 hover:opacity-100">
      <img
        alt={logo.alt}
        src={logo.src}
        width={logo.width}
        height={logo.height}
        loading="lazy"
        draggable={false}
        className={cn(
          "pointer-events-none h-5 w-auto select-none brightness-0 transition-[filter] duration-300 group-hover:brightness-100 group-hover:invert-0 sm:h-6 md:h-7",
          tone === "dark" && "invert",
          logo.className,
        )}
      />
      {logo.label && (
        <span
          className={cn(
            "select-none text-sm font-semibold tracking-[0.18em] sm:text-base md:text-lg",
            tone === "dark" ? "text-white" : "text-black",
          )}
        >
          {logo.label}
        </span>
      )}
    </span>
  );

  if (!logo.href) return content;

  return (
    <a
      href={logo.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={logo.alt}
      className="shrink-0"
    >
      {content}
    </a>
  );
});

export const LogoMarquee = memo(function LogoMarquee({
  logos,
  className,
  tone = "dark",
}: {
  logos: Logo[];
  className?: string;
  /** "dark" = white logos for dark backgrounds, "light" = black logos for light backgrounds */
  tone?: Tone;
}) {
  const isMobile = useIsMobile();

  return (
    <div
      className={cn(
        "max-w-7xl mx-auto overflow-hidden py-3 md:py-4",
        "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        "md:[mask-image:linear-gradient(to_right,transparent,black_25%,black_75%,transparent)]",
        className,
      )}
    >
      <InfiniteSlider gap={isMobile ? 36 : 56} duration={isMobile ? 55 : 80}>
        {[...logos, ...logos].map((logo, i) => (
          <LogoItem key={`${logo.alt}-${i}`} logo={logo} tone={tone} />
        ))}
      </InfiniteSlider>
    </div>
  );
});

LogoMarquee.displayName = "LogoMarquee";
export default LogoMarquee;
