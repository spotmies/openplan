import { NextResponse } from "next/server";
import { BLOG_API_URL, BLOG_SITE_SECRET } from "@/lib/blog/config";

/**
 * Newsletter sign-up proxy: checks the Turnstile CAPTCHA (when configured), then forwards to the API with the
 * site secret and the reader's IP for rate limiting. The API is never called from the browser directly.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: unknown; source?: unknown; turnstileToken?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim().slice(0, 254) : "";
  const source = typeof body?.source === "string" ? body.source.slice(0, 120) : "blog";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (!BLOG_API_URL || !BLOG_SITE_SECRET) {
    return NextResponse.json({ error: "Sign-ups are not available right now." }, { status: 503 });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || request.headers.get("x-real-ip") || "";

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (secret) {
    const token = typeof body?.turnstileToken === "string" ? body.turnstileToken : "";
    const form = new URLSearchParams({ secret, response: token });
    if (ip) form.set("remoteip", ip);
    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form, cache: "no-store" })
      .then((r) => r.json() as Promise<{ success?: boolean }>)
      .catch(() => ({ success: false }));
    if (!check.success) return NextResponse.json({ error: "Please complete the check and try again." }, { status: 400 });
  }

  const res = await fetch(`${BLOG_API_URL}/blog/subscribe`, {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json", "x-blog-site-secret": BLOG_SITE_SECRET, ...(ip ? { "x-subscriber-ip": ip } : {}) },
    body: JSON.stringify({ email, source }),
  }).catch(() => null);

  if (!res) return NextResponse.json({ error: "Sign-ups are not available right now." }, { status: 503 });
  if (res.status === 429) return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 });
  if (!res.ok) return NextResponse.json({ error: "That didn't work. Please try again." }, { status: 400 });
  return NextResponse.json({ status: "check_email" });
}
