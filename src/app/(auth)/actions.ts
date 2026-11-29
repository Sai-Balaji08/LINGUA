"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured, siteUrl } from "@/lib/env";
import { fail, fieldErrorsFrom, succeed, type ActionState } from "@/lib/action-state";
import { newPasswordSchema, resetRequestSchema, safeNext, signInSchema, signUpSchema, verifyOtpSchema } from "@/lib/auth-schemas";
import { classifyResendError, classifySignUpError, isEmailRateLimitError, isUnconfirmedEmailError } from "@/lib/auth-errors";
import { buildCallbackUrl, resolveSiteOrigin } from "@/lib/site-url";

/** Server Actions for authentication. All validation happens here, on the server. */

const NOT_CONFIGURED = "LINGUA is not connected to Supabase yet. Follow the setup steps in README.md.";

/** Where Supabase should send people after they click an email link. */
async function origin(): Promise<string> {
  const h = await headers();
  return resolveSiteOrigin({
    forwardedHost: h.get("x-forwarded-host"),
    host: h.get("host"),
    forwardedProto: h.get("x-forwarded-proto"),
    envSiteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? siteUrl,
    vercelProductionUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    vercelUrl: process.env.VERCEL_URL,
  });
}

export async function signUp(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured()) return fail(NOT_CONFIGURED);
  const parsed = signUpSchema.safeParse({
    displayName: formData.get("displayName"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return fail("Please fix the highlighted fields.", fieldErrorsFrom(parsed.error.issues));

  const { displayName, email, password } = parsed.data;
  const callbackUrl = buildCallbackUrl(await origin(), "/onboarding");
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName },
      emailRedirectTo: callbackUrl,
    },
  });

  if (error) {
    console.error("[auth:signUp] Supabase error:", error.code ?? "unknown", error.message);
    const classified = classifySignUpError(error);
    return fail(classified.message, classified.fieldErrors, classified.unconfirmedEmail ? email : undefined);
  }

  // Supabase returns an empty identities list (and no error) when the email is already registered
  // (including accounts that signed up earlier and never confirmed their email).
  if (data.user && data.user.identities && data.user.identities.length === 0) {
    return fail(
      "An account with this email already exists. Try logging in, or resend your verification email if you have not confirmed it yet.",
      { email: "Already registered." },
      email,
    );
  }

  // If email confirmation is switched off in Supabase, a session exists right away.
  if (data.session) {
    revalidatePath("/", "layout");
    redirect("/onboarding");
  }
  redirect(`/verify?email=${encodeURIComponent(email)}`);
}

export async function signIn(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured()) return fail(NOT_CONFIGURED);
  const parsed = signInSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return fail("Please fix the highlighted fields.", fieldErrorsFrom(parsed.error.issues));

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    if (isUnconfirmedEmailError(error)) {
      return fail(
        "Please verify your email before logging in. If you did not receive the email, use the link below to resend it.",
        undefined,
        parsed.data.email,
      );
    }
    if (isEmailRateLimitError(error)) return fail("Too many attempts. Please wait a minute and try again.");
    // One message for "no such user" and "wrong password", so the form cannot be used to discover accounts.
    return fail("That email and password do not match.");
  }
  revalidatePath("/", "layout");
  redirect(safeNext(formData.get("next")));
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  revalidatePath("/", "layout");
  redirect("/");
}

export async function requestPasswordReset(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured()) return fail(NOT_CONFIGURED);
  const parsed = resetRequestSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return fail("Please fix the highlighted fields.", fieldErrorsFrom(parsed.error.issues));

  const callbackUrl = buildCallbackUrl(await origin(), "/reset-password");
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: callbackUrl,
  });
  if (error) {
    console.error("[auth:resetPassword] Supabase error:", error.code ?? "unknown", error.message);
    if (isEmailRateLimitError(error)) {
      return fail("Email sending limit reached. Please wait a bit before requesting another reset link.");
    }
  }
  // Always the same answer, whether or not the account exists.
  return succeed("If an account exists for that email, a reset link is on its way. It can take a minute to arrive.");
}

export async function updatePassword(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured()) return fail(NOT_CONFIGURED);
  const parsed = newPasswordSchema.safeParse({ password: formData.get("password"), confirm: formData.get("confirm") });
  if (!parsed.success) return fail("Please fix the highlighted fields.", fieldErrorsFrom(parsed.error.issues));

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return fail("This reset link has expired. Request a new one.");

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    if (/same|different/i.test(error.message)) return fail("Choose a password you have not used before.", { password: "Must be different from the old one." });
    return fail("We could not update your password. Please try again.");
  }
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function resendVerification(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured()) return fail(NOT_CONFIGURED);
  const parsed = resetRequestSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return fail("Enter a valid email address.", fieldErrorsFrom(parsed.error.issues));

  const callbackUrl = buildCallbackUrl(await origin(), "/onboarding");
  const supabase = await createClient();
  const { error } = await supabase.auth.resend({
    type: "signup",
    email: parsed.data.email,
    options: { emailRedirectTo: callbackUrl },
  });
  if (error) {
    console.error("[auth:resendVerification] Supabase error:", error.code ?? "unknown", error.message);
    return fail(classifyResendError(error));
  }
  return succeed("Verification email sent. Check your inbox and spam folder.");
}

export async function verifyEmailCode(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured()) return fail(NOT_CONFIGURED);
  const parsed = verifyOtpSchema.safeParse({
    email: formData.get("email"),
    code: formData.get("code"),
  });
  if (!parsed.success) return fail("Please fix the highlighted fields.", fieldErrorsFrom(parsed.error.issues));

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({
    email: parsed.data.email,
    token: parsed.data.code,
    type: "signup",
  });
  if (error) {
    console.error("[auth:verifyEmailCode] Supabase error:", error.code ?? "unknown", error.message);
    if (/expired/i.test(error.message)) return fail("That code has expired. Send a new verification email and try again.", { code: "Code expired." });
    return fail("That verification code did not match. Check the latest email or request a new one.", { code: "Invalid code." });
  }
  revalidatePath("/", "layout");
  redirect("/onboarding");
}
