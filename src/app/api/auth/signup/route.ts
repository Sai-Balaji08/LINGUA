import { NextResponse, type NextRequest } from "next/server";
import {
  SESSION_COOKIE,
  VAULT_COOKIE,
  createAccountRecord,
  createSessionToken,
  createVaultToken,
  credentialsSchema,
  getMemoryAccounts,
  isTrustedRequest,
  mergeVaultAccount,
  normalizeUsername,
  readVaultCookie,
  serializeCookie,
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
  const existing = memory.get(key) ?? vault.find((a) => a.k === key);

  if (existing) {
    return NextResponse.json(
      {
        ok: false,
        error: "That username is already taken. Switch to Sign in or choose another username.",
        fieldErrors: { username: "Already registered." },
      },
      { status: 409 },
    );
  }

  const record = createAccountRecord(username, password);
  memory.set(record.k, record);

  const nextVault = mergeVaultAccount(vault, record);
  const sessionToken = createSessionToken(record.u);
  const vaultToken = createVaultToken(nextVault);

  const response = NextResponse.json({ ok: true, user: { username: record.u, key: record.k } });
  response.headers.append("Set-Cookie", serializeCookie(SESSION_COOKIE, sessionToken));
  response.headers.append("Set-Cookie", serializeCookie(VAULT_COOKIE, vaultToken));
  return response;
}
