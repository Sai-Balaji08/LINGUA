import { describe, expect, it } from "vitest";
import {
  createAccountRecord,
  createSessionToken,
  createVaultToken,
  credentialsSchema,
  hashPassword,
  mergeVaultAccount,
  readVaultCookie,
  sanitizeNextPath,
  shouldRefreshSession,
  verifyPassword,
  verifySessionToken,
} from "@/lib/local-auth";

describe("local username/password auth", () => {
  it("hashes and verifies passwords with unique random salts", () => {
    const a = hashPassword("mysecret");
    const b = hashPassword("mysecret");
    expect(a.salt).not.toBe(b.salt);
    expect(a.hash).not.toBe(b.hash);
    expect(verifyPassword("mysecret", a.salt, a.hash)).toBe(true);
    expect(verifyPassword("wrongpass", a.salt, a.hash)).toBe(false);
  });

  it("accepts Unicode usernames such as Telugu and rejects too-short credentials", () => {
    expect(credentialsSchema.safeParse({ username: "సాయి", password: "pass1234" }).success).toBe(true);
    expect(credentialsSchema.safeParse({ username: "a", password: "pass1234" }).success).toBe(false);
    expect(credentialsSchema.safeParse({ username: "sai", password: "123" }).success).toBe(false);
  });

  it("signs, verifies, refreshes, and rejects tampered or expired session tokens", () => {
    const now = 1_700_000_000;
    const token = createSessionToken("SaiLearner", now);
    const verified = verifySessionToken(token, now + 60);
    expect(verified?.username).toBe("SaiLearner");
    expect(verified?.key).toBe("sailearner");

    // Fresh token does not need refresh yet; token older than 1 hour does.
    expect(shouldRefreshSession(verified!, now + 60)).toBe(false);
    expect(shouldRefreshSession(verified!, now + 3601)).toBe(true);

    // Tampered token must fail.
    expect(verifySessionToken(`${token}x`, now + 60)).toBeNull();
    // Expired token must fail.
    expect(verifySessionToken(token, now + 60 * 60 * 24 * 31)).toBeNull();
  });

  it("sanitizes post-login redirect paths against open redirects", () => {
    expect(sanitizeNextPath("/learn/greetings-1")).toBe("/learn/greetings-1");
    expect(sanitizeNextPath("/vocabulary?mode=review")).toBe("/vocabulary?mode=review");
    expect(sanitizeNextPath("//evil.com")).toBe("/");
    expect(sanitizeNextPath("https://evil.com")).toBe("/");
    expect(sanitizeNextPath("/api/auth/me")).toBe("/");
    expect(sanitizeNextPath(undefined)).toBe("/");
  });

  it("persists and recovers hashed accounts from a signed vault token", () => {
    const rec = createAccountRecord("Sai", "open1234");
    const vaultToken = createVaultToken(mergeVaultAccount([], rec));
    const recovered = readVaultCookie(vaultToken);
    expect(recovered).toHaveLength(1);
    expect(recovered[0].u).toBe("Sai");
    expect(verifyPassword("open1234", recovered[0].s, recovered[0].h)).toBe(true);
    expect(readVaultCookie(`${vaultToken}tamper`)).toHaveLength(0);
  });
});
