import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/local-auth";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const user = verifySessionToken(token);
  return NextResponse.json({ user: user ? { username: user.username, key: user.key } : null });
}
