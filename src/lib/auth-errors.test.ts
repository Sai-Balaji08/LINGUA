import { describe, expect, it } from "vitest";
import { classifyResendError, classifySignUpError, isEmailDeliveryError, isEmailRateLimitError, isUnconfirmedEmailError } from "@/lib/auth-errors";

describe("auth error classification", () => {
  it("detects unconfirmed email errors by code and message", () => {
    expect(isUnconfirmedEmailError({ code: "email_not_confirmed", message: "Email not confirmed" })).toBe(true);
    expect(isUnconfirmedEmailError({ message: "Invalid login credentials" })).toBe(false);
  });

  it("detects Supabase email rate-limit errors", () => {
    expect(isEmailRateLimitError({ code: "over_email_send_rate_limit", message: "Email rate limit exceeded" })).toBe(true);
    expect(classifySignUpError({ code: "over_email_send_rate_limit" }).message).toMatch(/custom SMTP/i);
  });

  it("detects SMTP and confirmation delivery failures", () => {
    expect(isEmailDeliveryError({ message: "Error sending confirmation email" })).toBe(true);
    expect(classifyResendError({ message: "Error sending confirmation email" })).toMatch(/SMTP/i);
  });

  it("explains unauthorized email addresses on Supabase built-in mailer", () => {
    expect(classifySignUpError({ code: "email_address_not_authorized" }).message).toMatch(/default mailer/i);
    expect(classifyResendError({ code: "email_address_not_authorized" })).toMatch(/custom SMTP/i);
  });

  it("marks duplicate signups with unconfirmedEmail hint so users can resend verification", () => {
    const res = classifySignUpError({ message: "User already registered" });
    expect(res.unconfirmedEmail).toBe(true);
    expect(res.fieldErrors?.email).toBeDefined();
  });
});
