import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth-schemas";
import { siteUrl } from "@/lib/env";
import { resolveSiteOrigin } from "@/lib/site-url";

/**
 * The page Supabase email links point to (verification and password reset).
 * It trades the one-time code in the URL for a real session cookie, then sends the person on.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const redirectOrigin = resolveSiteOrigin({
    forwardedHost: request.headers.get("x-forwarded-host"),
    host: request.headers.get("host") ?? request.nextUrl.host,
    forwardedProto: request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", ""),
    envSiteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? siteUrl,
    vercelProductionUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    vercelUrl: process.env.VERCEL_URL,
  });

  const next = safeNext(searchParams.get("next"), "/dashboard");
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const errCode = searchParams.get("error_code");

  if (searchParams.get("error")) {
    const reason = errCode === "otp_expired" ? "expired" : "link";
    return NextResponse.redirect(new URL(`/login?error=${reason}`, redirectOrigin));
  }

  const supabase = await createClient();
  let ok = false;
  let failureReason = "link";

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      console.error("[auth:callback] exchangeCodeForSession failed:", error.code ?? "unknown", error.message);
      if (/code verifier|pkce/i.test(error.message)) failureReason = "pkce";
      else if (/expired/i.test(error.message)) failureReason = "expired";
    } else {
      ok = true;
    }
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (error) {
      console.error("[auth:callback] verifyOtp failed:", error.code ?? "unknown", error.message);
      if (/expired/i.test(error.message)) failureReason = "expired";
    } else {
      ok = true;
    }
  }

  if (ok) return NextResponse.redirect(new URL(next, redirectOrigin));
  return NextResponse.redirect(new URL(`/login?error=${failureReason}`, redirectOrigin));
}
