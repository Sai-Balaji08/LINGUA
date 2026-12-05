import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/local-auth";

const PROTECTED = ["/learn", "/vocabulary", "/progress"];

const startsWithAny = (path: string, prefixes: string[]) =>
  prefixes.some((p) => path === p || path.startsWith(`${p}/`));

/** Redirects unauthenticated visitors on private routes back to the username/password entry page. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (startsWithAny(pathname, PROTECTED) && !request.cookies.get(SESSION_COOKIE)?.value) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
