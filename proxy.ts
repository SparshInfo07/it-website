import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const DESIGN_HOSTS = new Set(["design.sparshit.com", "design.localhost"]);
const MAIN_HOSTS = new Set(["www.sparshit.com", "sparshit.com"]);

const DESIGN_ORIGIN = "https://design.sparshit.com";

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const { pathname } = request.nextUrl;

  if (DESIGN_HOSTS.has(host)) {
    // Leave Next.js internals (e.g. dev overlay endpoints) alone
    if (pathname.startsWith("/_next") || pathname.startsWith("/__nextjs")) {
      return NextResponse.next();
    }

    // design.sparshit.com/ (and design.localhost:3000/ locally) serves /design
    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/design";
      return NextResponse.rewrite(url);
    }

    // Keep design.sparshit.com strictly a single page: redirect any other path back to /
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url, 308);
  }

  // Keep canonical subdomain URL when someone visits www.sparshit.com/design
  if (MAIN_HOSTS.has(host) && (pathname === "/design" || pathname === "/design/")) {
    return NextResponse.redirect(new URL("/", DESIGN_ORIGIN), 308);
  }

  return NextResponse.next();
}

export const config = {
  // Skip API routes, Next.js internals, and static files in /public
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
