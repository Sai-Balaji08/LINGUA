import type { Metadata } from "next";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { ResendForm, VerifyCodeForm } from "@/components/auth/AuthForms";
import { z } from "zod";

export const metadata: Metadata = { title: "Check your email" };

export default async function VerifyPage({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email } = await searchParams;
  const valid = z.email().safeParse(email).success ? (email as string) : null;
  return (
    <>
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cobalt-soft text-cobalt">
        <MailCheck size={28} aria-hidden="true" />
      </div>
      <h1 className="text-3xl font-extrabold">Check your email</h1>
      <p className="mb-5 mt-2 text-mute">
        {valid ? (
          <>
            We sent a confirmation email to <strong className="text-ink">{valid}</strong>. Click the link inside (in this same browser) to verify your address and start setting up your course.
          </>
        ) : (
          "Enter your email below to resend your confirmation link, or confirm with the 6-digit code from your email."
        )}
      </p>

      <div className="space-y-5">
        <ResendForm email={valid} />
        <div className="border-t border-line pt-5">
          <VerifyCodeForm email={valid} />
        </div>
      </div>

      <p className="mt-5 text-xs text-mute">
        Still no email after a couple of minutes? Check your spam folder. On hosted deployments, Supabase&apos;s default email service limits verification emails to a few per hour unless custom SMTP is configured.
      </p>
      <p className="mt-6 text-center text-sm text-mute">
        <Link href="/login" className="font-semibold text-cobalt hover:underline">
          Back to log in
        </Link>
      </p>
    </>
  );
}
