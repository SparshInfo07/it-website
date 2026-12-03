import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const DESIGN_HOSTS = new Set(["design.sparshit.com", "design.localhost"]);
const MAIN_HOSTS = new Set(["www.sparshit.com", "sparshit.com"]);

const MAIN_ORIGIN = "https://www.sparshit.com"; // canonical main host (apex 308s to www)
const DESIGN_ORIGIN = "https://design.sparshit.com";

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const { pathname, search } = request.nextUrl;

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

    // Avoid a duplicate URL: design.sparshit.com/design -> design.sparshit.com/
    if (pathname === "/design" || pathname === "/design/") {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url, 308);
    }

    // Every other page lives on the main site.
    // Not done for design.localhost: Next.js treats every loopback host as
    // "localhost" and turns a redirect to http://localhost:3000 into a relative
    // Location, which would send the browser back to design.localhost in a loop.
    if (host === "design.localhost") {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL(`${pathname}${search}`, MAIN_ORIGIN), 308);
  }

  // Keep canonical subdomain URL when someone visits sparshit.com/design
  if (MAIN_HOSTS.has(host) && (pathname === "/design" || pathname === "/design/")) {
    return NextResponse.redirect(new URL("/", DESIGN_ORIGIN), 308);
  }

  return NextResponse.next();
}

export const config = {
  // Skip API routes, Next.js internals, and static files in /public
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
