// The house page vocabulary for server-rendered marketing pages: railed frame, mono breadcrumbs, two-tone heads,
// ruled sheets with "+" marks. No motion and no client code, so every word is there without JavaScript.
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";

export const FRAME = "relative mx-auto w-[min(1600px,calc(100%-2*clamp(12px,2.4vw,36px)))] border-x";
export const PAD = "px-[clamp(20px,3vw,48px)]";

export const pad2 = (i: number) => String(i + 1).padStart(2, "0");

/** A hairline "+" mark sitting on a ruled corner. */
export function Cross({ className, dark = false }: { className: string; dark?: boolean }) {
  const c = dark ? "bg-white/35" : "bg-black/30";
  return (
    <span aria-hidden className={`pointer-events-none absolute z-[1] h-[9px] w-[9px] ${className}`}>
      <span className={`absolute left-1/2 top-0 h-full w-px -translate-x-1/2 ${c}`} />
      <span className={`absolute left-0 top-1/2 h-px w-full -translate-y-1/2 ${c}`} />
    </span>
  );
}

export function Crumb({ trail, dark = false }: { trail: string[]; dark?: boolean }) {
  return (
    <p className={`m-0 font-mono text-[12px] uppercase leading-[1.5] tracking-[0.1em] sm:text-[13px] ${dark ? "text-white/60" : "text-neutral-500"}`}>
      <span className={dark ? "text-white" : "text-brand-ink"}>OpenPlan</span>
      {trail.map((t) => (
        <span key={t}>
          {" "}
          <span aria-hidden className={dark ? "text-white/25" : "text-neutral-300"}>
            /
          </span>{" "}
          {t}
        </span>
      ))}
    </p>
  );
}

/** One railed band of the page. */
export function Band({ children, dark = false, id }: { children: ReactNode; dark?: boolean; id?: string }) {
  return (
    <section id={id} className={`relative ${dark ? "bg-[#0A0A0B] text-white" : "bg-white"}`}>
      <div className={`${FRAME} ${dark ? "border-white/[0.08]" : "border-black/[0.08]"}`}>
        <div className={`${PAD} py-[clamp(72px,9vw,120px)]`}>{children}</div>
      </div>
    </section>
  );
}

export function BandHead({ trail, title, lede, dark = false }: { trail: string[]; title: [string, string]; lede?: string; dark?: boolean }) {
  return (
    <div className="grid items-end gap-x-[clamp(32px,5vw,80px)] gap-y-6 lg:grid-cols-2">
      <div>
        <Crumb trail={trail} dark={dark} />
        <h2 className="mt-7 text-balance text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.04em]">
          {title[0]} <span className={`block ${dark ? "text-white/60" : "text-neutral-500"}`}>{title[1]}</span>
        </h2>
      </div>
      {lede && (
        <p className={`m-0 max-w-[46ch] text-pretty text-[16px] leading-[1.6] sm:text-[17px] lg:justify-self-end ${dark ? "text-white/70" : "text-neutral-600"}`}>{lede}</p>
      )}
    </div>
  );
}

export function CtaLink({ href, children, solid = false }: { href: string; children: string; solid?: boolean }) {
  return (
    <Link
      href={href}
      className={`group/cta inline-flex h-12 w-full items-center justify-between gap-6 px-5 font-mono text-[12px] uppercase tracking-[0.1em] transition-[background-color,border-color,color] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:w-auto sm:min-w-[220px] ${
        solid ? "bg-brand text-white hover:bg-brand-hover" : "border border-black/[0.14] bg-white text-brand-ink hover:border-brand-ink hover:bg-brand-ink hover:text-white"
      }`}
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" strokeWidth={1.75} aria-hidden />
    </Link>
  );
}

/** A ruled grid of titled notes; with `href` the whole note is a link. */
export function NoteGrid({ items, dark = false, numbered = false }: { items: { title: string; text: string; href?: string; linkLabel?: string }[]; dark?: boolean; numbered?: boolean }) {
  const line = dark ? "border-white/[0.12]" : "border-black/[0.1]";
  return (
    <div className={`relative mt-[clamp(40px,5vw,72px)] border-t ${line}`}>
      <Cross dark={dark} className="-left-[5px] -top-[5px]" />
      <Cross dark={dark} className="-right-[5px] -top-[5px]" />
      <ul className="m-0 grid list-none p-0 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.title} className={`relative border-b px-[clamp(4px,2vw,32px)] py-[clamp(26px,3vw,38px)] lg:[&:not(:nth-child(3n+1))]:border-l ${line} sm:max-lg:[&:nth-child(even)]:border-l`}>
            {numbered && <span className={`mb-5 block font-mono text-[12px] leading-none tracking-[0.1em] ${dark ? "text-brand-light" : "text-brand"}`}>{pad2(i)}</span>}
            <h3 className="m-0 text-[clamp(1.15rem,1.5vw,1.35rem)] font-medium leading-[1.25] tracking-[-0.02em]">{it.title}</h3>
            <p className={`m-0 mt-3 text-pretty text-[15px] leading-[1.6] ${dark ? "text-white/70" : "text-neutral-600"}`}>{it.text}</p>
            {it.href && (
              <Link href={it.href} className={`mt-4 inline-flex items-center gap-1.5 py-1 text-[14px] font-medium underline-offset-4 hover:underline ${dark ? "text-brand-light" : "text-brand"}`}>
                {it.linkLabel ?? "Learn more"}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Questions as native disclosure widgets: the answers are in the page either way. */
export function QuestionList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mt-[clamp(36px,4vw,56px)] border-t border-black/[0.1]">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="group border-b border-black/[0.1]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[17px] font-medium leading-[1.35] tracking-[-0.015em] sm:text-[19px] [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus className="h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} aria-hidden />
          </summary>
          <p className="m-0 max-w-[72ch] pb-7 text-pretty text-[16px] leading-[1.65] text-neutral-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ClosingCta({ trail, title, lede }: { trail: string[]; title: [string, string]; lede: string }) {
  return (
    <Band>
      <div className="relative grid items-end gap-x-[clamp(32px,5vw,80px)] gap-y-10 border-y border-black/[0.1] py-[clamp(40px,6vw,72px)] lg:grid-cols-[minmax(0,1fr)_auto]">
        <Cross className="-left-[5px] -top-[5px]" />
        <Cross className="-right-[5px] -top-[5px]" />
        <Cross className="-bottom-[5px] -left-[5px]" />
        <Cross className="-bottom-[5px] -right-[5px]" />
        <div>
          <Crumb trail={trail} />
          <h2 className="mt-7 text-balance text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.04em]">
            {title[0]} <span className="block text-neutral-500">{title[1]}</span>
          </h2>
          <p className="m-0 mt-6 max-w-[48ch] text-pretty text-[16px] leading-[1.6] text-neutral-600 sm:text-[17px]">{lede}</p>
        </div>
        <div className="flex flex-col gap-3">
          <CtaLink href="/waitlist" solid>
            Join the waitlist
          </CtaLink>
          <CtaLink href="/contact">Book a walkthrough</CtaLink>
        </div>
      </div>
    </Band>
  );
}
