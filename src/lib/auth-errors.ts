export interface SupabaseAuthErrorLike {
  message?: string;
  code?: string;
  status?: number;
}

export interface ClassifiedAuthError {
  message: string;
  fieldErrors?: Record<string, string>;
  unconfirmedEmail?: boolean;
}

function normalized(err: SupabaseAuthErrorLike): { msg: string; code: string } {
  return {
    msg: (err.message ?? "").toLowerCase(),
    code: (err.code ?? "").toLowerCase(),
  };
}

export function isUnconfirmedEmailError(err: SupabaseAuthErrorLike): boolean {
  const { msg, code } = normalized(err);
  return code === "email_not_confirmed" || /email not confirmed|confirm your email|not confirmed/i.test(msg);
}

export function isEmailRateLimitError(err: SupabaseAuthErrorLike): boolean {
  const { msg, code } = normalized(err);
  return (
    code === "over_email_send_rate_limit" ||
    code === "over_request_rate_limit" ||
    /email rate limit|rate limit|too many|security purposes.*seconds|after \d+ seconds/i.test(msg)
  );
}

export function isEmailDeliveryError(err: SupabaseAuthErrorLike): boolean {
  const { msg, code } = normalized(err);
  return (
    code === "email_address_not_authorized" ||
    code === "unexpected_failure" && /mail|smtp|confirm|send/i.test(msg) ||
    /error sending confirmation|error sending.*email|smtp|email address.*not authorized|mail/i.test(msg)
  );
}

export function classifySignUpError(err: SupabaseAuthErrorLike): ClassifiedAuthError {
  const { msg, code } = normalized(err);

  if (code === "user_already_exists" || /already|registered/i.test(msg)) {
    return {
      message: "An account with this email already exists. Log in, or resend the verification email if you have not confirmed it yet.",
      fieldErrors: { email: "Already registered." },
      unconfirmedEmail: true,
    };
  }

  if (code === "email_address_not_authorized") {
    return {
      message:
        "This email address cannot receive verification emails from Supabase's default mailer. Configure custom SMTP in Supabase Auth settings (or disable email confirmation for testing).",
    };
  }

  if (isEmailRateLimitError(err)) {
    return {
      message:
        "Email sending limit reached. Supabase's built-in mailer only allows a few emails per hour — please wait before retrying, or configure custom SMTP in Supabase.",
    };
  }

  if (isEmailDeliveryError(err)) {
    return {
      message:
        "Your account could not send the verification email. Check your Supabase SMTP settings and Redirect URLs for this site.",
    };
  }

  if (code === "signup_disabled" || /signups not allowed/i.test(msg)) {
    return { message: "New sign-ups are currently disabled in Supabase Auth settings." };
  }

  return { message: "We could not create your account. Please try again." };
}

export function classifyResendError(err: SupabaseAuthErrorLike): string {
  const { code } = normalized(err);

  if (code === "email_address_not_authorized") {
    return "Supabase's default email service cannot send to this address. Configure custom SMTP in Supabase Auth settings.";
  }

  if (isEmailRateLimitError(err)) {
    return "Email sending limit reached. Please wait a bit before requesting another email (Supabase's default mailer limits emails per hour).";
  }

  if (isEmailDeliveryError(err)) {
    return "We could not deliver the verification email right now. Check your Supabase SMTP and Redirect URL settings.";
  }

  return "We could not send the verification email. Please try again in a moment.";
}
