import { NextResponse, type NextRequest } from "next/server";
import { isIndexableHost } from "@/lib/seo/indexing";

/** Every host except the canonical one answers with X-Robots-Tag: noindex, so copies never reach search results. */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  if (!isIndexableHost(request.headers.get("host"))) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  // Pages, routes and public files; build assets don't need the header.
  matcher: ["/((?!_next/static|_next/image|favicon).*)"],
};
