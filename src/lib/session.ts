import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, sanitizeNextPath, verifySessionToken, type SessionUser } from "@/lib/local-auth";

/** Reads and cryptographically verifies the current signed-in user from the HttpOnly session cookie. */
export async function getCurrentUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

/**
 * Mandatory server-side session guard for every private page.
 * Redirects unauthenticated or expired sessions back to "/" with a validated return path.
 */
export async function requireSession(returnTo?: string): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    const safeNext = sanitizeNextPath(returnTo);
    redirect(safeNext !== "/" ? `/?next=${encodeURIComponent(safeNext)}` : "/");
  }
  return user;
}
