"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import CaptchaField from "@/components/CaptchaField";
import { MONO_LABEL } from "./ui";

const CAPTCHA_ON = !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

/**
 * Newsletter sign-up. Double opt-in: the backend emails a confirmation link and only confirmed addresses are
 * ever mailed. Posts to this site's /api/blog/subscribe, which checks the CAPTCHA and forwards to the API.
 */
export default function NewsletterForm({ source = "blog" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [reset, setReset] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (CAPTCHA_ON && !token) {
      setError("Please complete the security check.");
      return;
    }
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/blog/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, turnstileToken: token || undefined }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      setState("done");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setToken("");
      setReset((n) => n + 1);
    }
  }

  return (
    <section aria-labelledby="newsletter-title" className="grid gap-x-16 gap-y-8 border border-white/[0.1] bg-[#0d0d0e] p-6 sm:p-8 lg:grid-cols-2 lg:p-12">
      <div>
        <p className={`${MONO_LABEL} text-brand-light`}>Newsletter</p>
        <h2 id="newsletter-title" className="mt-3 max-w-[20ch] text-balance text-[26px] font-medium leading-[1.12] tracking-[-0.03em] sm:text-[32px]">
          New articles for hardware teams, in your inbox.
        </h2>
        <p className="mt-3 text-[16px] text-white/60">One email when we publish. No spam, unsubscribe in one click.</p>
      </div>

      {state === "done" ? (
        <p className="flex items-center gap-2 text-[15px] text-white" role="status">
          <Check className="h-4 w-4 text-brand-light" aria-hidden /> Almost done: check your inbox and confirm your email.
        </p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="h-12 w-full min-w-0 sm:flex-1 border border-white/15 bg-white/[0.03] px-3.5 text-[15px] text-white outline-none placeholder:text-white/55 focus:border-brand"
            />
            <button
              type="submit"
              disabled={state === "sending"}
              className={`inline-flex h-12 flex-none items-center justify-center gap-2 bg-brand px-5 ${MONO_LABEL} text-[12px] text-white transition-colors hover:bg-brand-hover disabled:opacity-60`}
            >
              {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ArrowRight className="h-4 w-4" aria-hidden />}
              Subscribe
            </button>
          </div>
          {CAPTCHA_ON && <CaptchaField bare onVerify={setToken} resetTrigger={reset} />}
          {error && (
            <p className="text-[14px] text-red-400" role="alert">
              {error}
            </p>
          )}
          <p className="text-[12px] text-white/55">
            By subscribing you agree to receive these emails. See our{" "}
            <a href="/privacy" className="underline hover:text-white/60">
              privacy notice
            </a>
            .
          </p>
        </form>
      )}
    </section>
  );
}
