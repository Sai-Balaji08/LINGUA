import crypto from "node:crypto";
import { z } from "zod";

/**
 * Pure server-side username/password authentication for zero-DB Vercel deployments.
 * - Passwords are salted and hashed with Node's crypto.scryptSync (never stored in plaintext).
 * - Session tokens and account vault records are HMAC-SHA256 signed with AUTH_SECRET
 *   (falling back to a process-scoped 32-byte random secret in local dev).
 * - Auth cookies are HttpOnly and never exposed to client JavaScript or localStorage.
 */

export const SESSION_COOKIE = "lingua_session";
export const VAULT_COOKIE = "lingua_vault";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days
const MAX_VAULT_ACCOUNTS = 6;

export const credentialsSchema = z.object({
  username: z
    .string()
    .trim()
    .min(2, "Username must be at least 2 characters.")
    .max(40, "Username must be 40 characters or fewer.")
    .refine((u) => !/[\r\n\t\0]/.test(u), "Username contains invalid characters."),
  password: z
    .string()
    .min(4, "Password must be at least 4 characters.")
    .max(72, "Password must be 72 characters or fewer."),
});

export interface SessionUser {
  username: string;
  key: string;
  iat: number;
  exp: number;
}

export interface StoredAccount {
  /** Original display username as entered by the learner. */
  u: string;
  /** Normalized lowercase key for case-insensitive lookup. */
  k: string;
  /** Random hex salt for scrypt. */
  s: string;
  /** 64-byte scrypt derived key (hex). */
  h: string;
}

const globalForAuth = globalThis as typeof globalThis & {
  __linguaAuthSecret?: Buffer;
  __linguaAccounts?: Map<string, StoredAccount>;
};

function getSigningSecret(): Buffer {
  const configured = process.env.AUTH_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return crypto.createHash("sha256").update(configured).digest();
  }
  if (!globalForAuth.__linguaAuthSecret) {
    globalForAuth.__linguaAuthSecret = crypto.randomBytes(32);
  }
  return globalForAuth.__linguaAuthSecret;
}

export function getMemoryAccounts(): Map<string, StoredAccount> {
  if (!globalForAuth.__linguaAccounts) {
    globalForAuth.__linguaAccounts = new Map<string, StoredAccount>();
  }
  return globalForAuth.__linguaAccounts;
}

export function normalizeUsername(username: string): string {
  return username.trim().normalize("NFC").toLowerCase();
}

export function hashPassword(password: string, salt = crypto.randomBytes(16).toString("hex")): { salt: string; hash: string } {
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash: derived };
}

export function verifyPassword(password: string, salt: string, expectedHex: string): boolean {
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function signPayload(data: unknown): string {
  const payload = Buffer.from(JSON.stringify(data), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getSigningSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

function verifyPayload<T>(token: string | undefined | null): T | null {
  if (!token) return null;
  const dot = token.indexOf(".");
  if (dot <= 0 || dot === token.length - 1) return null;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = crypto.createHmac("sha256", getSigningSecret()).update(payload).digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

const SESSION_REFRESH_AGE_SECONDS = 60 * 60; // Refresh cookie sliding window after 1 hour of activity

export function createSessionToken(username: string, nowSec = Math.floor(Date.now() / 1000)): string {
  const clean = username.trim().normalize("NFC");
  const session: SessionUser = {
    username: clean,
    key: normalizeUsername(clean),
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  };
  return signPayload(session);
}

export function verifySessionToken(token: string | undefined | null, nowSec = Math.floor(Date.now() / 1000)): SessionUser | null {
  const parsed = verifyPayload<SessionUser>(token);
  if (!parsed || typeof parsed.username !== "string" || typeof parsed.key !== "string" || typeof parsed.exp !== "number") {
    return null;
  }
  if (parsed.exp <= nowSec) return null;
  return parsed;
}

/** Returns true when a valid session should be refreshed to extend its sliding window. */
export function shouldRefreshSession(user: SessionUser, nowSec = Math.floor(Date.now() / 1000)): boolean {
  return nowSec - user.iat >= SESSION_REFRESH_AGE_SECONDS;
}

/** Validates a post-login redirect target so it can only point to a safe in-app relative path. */
export function sanitizeNextPath(raw: string | null | undefined): string {
  if (!raw || typeof raw !== "string") return "/";
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\") || trimmed.startsWith("/api/")) {
    return "/";
  }
  return trimmed;
}

export function readVaultCookie(token: string | undefined | null): StoredAccount[] {
  const parsed = verifyPayload<StoredAccount[]>(token);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(
    (a): a is StoredAccount =>
      Boolean(a) &&
      typeof a.u === "string" &&
      typeof a.k === "string" &&
      typeof a.s === "string" &&
      typeof a.h === "string",
  );
}

export function createVaultToken(accounts: StoredAccount[]): string {
  return signPayload(accounts.slice(-MAX_VAULT_ACCOUNTS));
}

export function createAccountRecord(username: string, password: string): StoredAccount {
  const clean = username.trim().normalize("NFC");
  const { salt, hash } = hashPassword(password);
  return { u: clean, k: normalizeUsername(clean), s: salt, h: hash };
}

export function mergeVaultAccount(existing: StoredAccount[], record: StoredAccount): StoredAccount[] {
  const filtered = existing.filter((a) => a.k !== record.k);
  return [...filtered, record].slice(-MAX_VAULT_ACCOUNTS);
}

/** Builds a Set-Cookie string safe for both HTTPS/iframe previews and localhost Chromium. */
export function serializeCookie(name: string, value: string, maxAge = SESSION_TTL_SECONDS): string {
  const parts = [
    `${name}=${value}`,
    "Path=/",
    `Max-Age=${maxAge}`,
    "HttpOnly",
    "Secure",
    "SameSite=None",
    "Partitioned",
  ];
  return parts.join("; ");
}

export function clearCookie(name: string): string {
  return serializeCookie(name, "", 0);
}

/** Verifies same-origin or custom request header on cookie-mutating POST routes. */
export function isTrustedRequest(headers: Headers): boolean {
  if (headers.get("x-requested-with") === "lingua-app") return true;
  const origin = headers.get("origin");
  if (!origin) return true;
  const host = (headers.get("x-forwarded-host") ?? headers.get("host") ?? "").split(",")[0]?.trim().toLowerCase();
  if (!host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host;
  } catch {
    return false;
  }
}
