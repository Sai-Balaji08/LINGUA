import { NextResponse, type NextRequest } from "next/server";
import {
  SESSION_COOKIE,
  clearCookie,
  createSessionToken,
  sanitizeNextPath,
  serializeCookie,
  shouldRefreshSession,
  verifySessionToken,
} from "@/lib/local-auth";

const PUBLIC_AUTH_APIS = new Set([
  "/api/auth/login",
  "/api/auth/signup",
  "/api/auth/logout",
  "/api/auth/me",
]);

/**
 * Mandatory session enforcement across every route in the application:
 * - Publicly accessible entry points are strictly "/" (which renders the AuthGate when signed out)
 *   and "/api/auth/*" endpoints.
 * - Every other page or API route requires a cryptographically valid, unexpired HttpOnly session cookie.
 * - Invalid/expired cookies are immediately cleared and redirected to "/?next=...".
 * - Valid sessions get no-store headers (preventing back-button cache leaks after logout)
 *   and sliding-window renewal.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (PUBLIC_AUTH_APIS.has(pathname)) {
    return NextResponse.next();
  }

  const rawToken = request.cookies.get(SESSION_COOKIE)?.value;
  const user = verifySessionToken(rawToken);

  // Any non-auth API route requires a valid session
  if (pathname.startsWith("/api/")) {
    if (!user) {
      const res = NextResponse.json({ ok: false, error: "Authentication required." }, { status: 401 });
      res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
      if (rawToken) res.headers.append("Set-Cookie", clearCookie(SESSION_COOKIE));
      return res;
    }
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    if (shouldRefreshSession(user)) {
      res.headers.append("Set-Cookie", serializeCookie(SESSION_COOKIE, createSessionToken(user.username)));
    }
    return res;
  }

  // Root entry page "/" renders AuthGate when unauthenticated and LearnerLanding when authenticated.
  if (pathname === "/") {
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    if (rawToken && !user) {
      res.headers.append("Set-Cookie", clearCookie(SESSION_COOKIE));
    } else if (user && shouldRefreshSession(user)) {
      res.headers.append("Set-Cookie", serializeCookie(SESSION_COOKIE, createSessionToken(user.username)));
    }
    return res;
  }

  // Mandatory session check for EVERY other page route (/learn, /learn/[id], /vocabulary, /progress, etc.)
  if (!user) {
    const url = request.nextUrl.clone();
    const safeNext = sanitizeNextPath(`${pathname}${search}`);
    url.pathname = "/";
    url.search = safeNext !== "/" ? `?next=${encodeURIComponent(safeNext)}` : "";
    const res = NextResponse.redirect(url);
    res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    if (rawToken) {
      res.headers.append("Set-Cookie", clearCookie(SESSION_COOKIE));
    }
    return res;
  }

  const res = NextResponse.next();
  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  if (shouldRefreshSession(user)) {
    res.headers.append("Set-Cookie", serializeCookie(SESSION_COOKIE, createSessionToken(user.username)));
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
