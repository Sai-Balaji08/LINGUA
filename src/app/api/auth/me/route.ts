import { NextResponse, type NextRequest } from "next/server";
import {
  SESSION_COOKIE,
  clearCookie,
  createSessionToken,
  serializeCookie,
  shouldRefreshSession,
  verifySessionToken,
} from "@/lib/local-auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const user = verifySessionToken(token);

  if (!user) {
    const res = NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    if (token) res.headers.append("Set-Cookie", clearCookie(SESSION_COOKIE));
    return res;
  }

  const res = NextResponse.json({
    authenticated: true,
    user: { username: user.username, key: user.key, exp: user.exp },
  });
  res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  if (shouldRefreshSession(user)) {
    res.headers.append("Set-Cookie", serializeCookie(SESSION_COOKIE, createSessionToken(user.username)));
  }
  return res;
}
