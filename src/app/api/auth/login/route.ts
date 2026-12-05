import { NextResponse, type NextRequest } from "next/server";
import {
  SESSION_COOKIE,
  VAULT_COOKIE,
  createSessionToken,
  credentialsSchema,
  getMemoryAccounts,
  isTrustedRequest,
  normalizeUsername,
  readVaultCookie,
  serializeCookie,
  verifyPassword,
} from "@/lib/local-auth";
import { fieldErrorsFrom } from "@/lib/action-state";

export async function POST(request: NextRequest) {
  if (!isTrustedRequest(request.headers)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const parsed = credentialsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please fix the highlighted fields.", fieldErrors: fieldErrorsFrom(parsed.error.issues) },
      { status: 400 },
    );
  }

  const { username, password } = parsed.data;
  const key = normalizeUsername(username);
  const memory = getMemoryAccounts();
  const vault = readVaultCookie(request.cookies.get(VAULT_COOKIE)?.value);
  const account = memory.get(key) ?? vault.find((a) => a.k === key);

  if (!account || !verifyPassword(password, account.s, account.h)) {
    return NextResponse.json(
      { ok: false, error: "That username and password do not match. Create a new account if you have not signed up yet." },
      { status: 401 },
    );
  }

  // Warm the in-memory store if recovered from signed vault cookie after a cold start.
  memory.set(account.k, account);

  const sessionToken = createSessionToken(account.u);
  const response = NextResponse.json({ ok: true, user: { username: account.u, key: account.k } });
  response.headers.append("Set-Cookie", serializeCookie(SESSION_COOKIE, sessionToken));
  return response;
}
