import { NextResponse, type NextRequest } from "next/server";
import { PREVIEW_COOKIE } from "@/lib/blog/preview";

/**
 * Entry point of an admin's "Preview" link: /api/blog/preview?id=…&token=…
 * Moves the token into an httpOnly cookie (out of the address bar, history and Referer headers) and opens the
 * preview page. The page itself asks the API to check the token, so a bad token just shows a 404.
 */
export function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id") ?? "";
  const token = request.nextUrl.searchParams.get("token") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(id) || !/^[\w.-]{10,200}$/.test(token)) {
    return new NextResponse("Invalid preview link", { status: 400 });
  }
  const res = NextResponse.redirect(new URL(`/blog/preview/${id}`, request.url), 303);
  res.cookies.set(PREVIEW_COOKIE, `${id}:${token}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/blog/preview",
    maxAge: 3600,
  });
  res.headers.set("Cache-Control", "no-store");
  return res;
}
