import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, clearCookie, isTrustedRequest } from "@/lib/local-auth";

export async function POST(request: NextRequest) {
  if (!isTrustedRequest(request.headers)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }

  const response = NextResponse.json({ ok: true });
  response.headers.append("Set-Cookie", clearCookie(SESSION_COOKIE));
  return response;
}
