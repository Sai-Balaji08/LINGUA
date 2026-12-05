"use client";

import { ArrowRight, Eye, EyeOff, Globe, Lock, User } from "lucide-react";
import { useState, type FormEvent } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LANGUAGES, SUPPORTED_LANGUAGES, type LangCode } from "@/lib/i18n/languages";
import { getUI } from "@/lib/i18n/translations";

export function AuthGate() {
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [previewLang, setPreviewLang] = useState<LangCode>("en");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ui = getUI(previewLang);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedUser = username.trim();
    if (trimmedUser.length < 2) {
      setError(ui.usernameHint);
      return;
    }
    if (password.length < 4) {
      setError(ui.passwordHint);
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "lingua-app",
        },
        body: JSON.stringify({ username: trimmedUser, password }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string; ok?: boolean };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Unable to continue. Please check your username and password.");
        setSubmitting(false);
        return;
      }

      // Navigate cleanly to the authenticated landing page so the server reads the new HttpOnly cookie.
      window.location.assign("/");
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper text-ink lg:grid lg:grid-cols-12">
      {/* Left editorial showcase panel */}
      <aside className="relative flex flex-col justify-between bg-cobalt px-6 py-8 text-white lg:col-span-5 lg:px-12 lg:py-12">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 font-display text-lg font-extrabold text-white">
              L
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-white">lingua</span>
          </div>
          <div className="lg:hidden">
            <ThemeToggle />
          </div>
        </div>

        <div className="my-10 space-y-6 lg:my-0">
          <p className="text-sm font-semibold tracking-wide text-white/80">
            {LANGUAGES[previewLang].greeting} · {LANGUAGES[previewLang].nativeName}
          </p>
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            {ui.askNativeTitle}
          </h1>
          <p className="max-w-md text-base leading-relaxed text-white/85">
            {ui.askNativeSubtitle}
          </p>

          {/* Interactive preview switcher so visitors can preview the welcome copy in their own script */}
          <div className="pt-2">
            <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/75">
              <Globe size={14} aria-hidden="true" />
              <span>{ui.changeNativeLang}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {SUPPORTED_LANGUAGES.map((code) => {
                const meta = LANGUAGES[code];
                const active = previewLang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setPreviewLang(code)}
                    className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                      active
                        ? "bg-white text-cobalt"
                        : "bg-white/12 text-white hover:bg-white/20"
                    }`}
                  >
                    {meta.nativeName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-white/75">
          {ui.authFootnote}
        </p>
      </aside>

      {/* Right username & password form */}
      <main className="flex flex-col justify-between px-6 py-8 sm:px-10 lg:col-span-7 lg:px-16 lg:py-12">
        <div className="hidden items-center justify-end lg:flex">
          <ThemeToggle />
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-6">
          {/* Interactive mode switcher */}
          <div
            role="tablist"
            aria-label="Account mode"
            className="mb-6 grid grid-cols-2 rounded-xl border border-line bg-sunk p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "signup"}
              onClick={() => {
                setMode("signup");
                setError(null);
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                mode === "signup" ? "bg-surface text-ink shadow-sm" : "text-mute hover:text-ink"
              }`}
            >
              {ui.authTabCreate}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "login"}
              onClick={() => {
                setMode("login");
                setError(null);
              }}
              className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                mode === "login" ? "bg-surface text-ink shadow-sm" : "text-mute hover:text-ink"
              }`}
            >
              {ui.authTabLogin}
            </button>
          </div>

          <div className="card p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-ink">
              {mode === "signup" ? ui.authTitleCreate : ui.authTitleLogin}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-mute">
              {mode === "signup" ? ui.authSubtitleCreate : ui.authSubtitleLogin}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <label htmlFor="auth-username" className="label">
                  {ui.usernameLabel}
                </label>
                <div className="relative">
                  <User
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute"
                  />
                  <input
                    id="auth-username"
                    name="username"
                    type="text"
                    required
                    minLength={2}
                    maxLength={40}
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={ui.usernamePlaceholder}
                    className="field !pl-10"
                  />
                </div>
                <p className="mt-1.5 text-xs text-mute">{ui.usernameHint}</p>
              </div>

              <div>
                <label htmlFor="auth-password" className="label">
                  {ui.passwordLabel}
                </label>
                <div className="relative">
                  <Lock
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute"
                  />
                  <input
                    id="auth-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={4}
                    maxLength={72}
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={ui.passwordPlaceholder}
                    className="field !pl-10 !pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-mute hover:text-ink"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-mute">{ui.passwordHint}</p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-coral/40 bg-coral-soft px-4 py-3 text-sm font-medium text-ink"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full !py-3 text-base"
              >
                <span>
                  {submitting
                    ? mode === "signup"
                      ? ui.creatingAccountBtn
                      : ui.signingInBtn
                    : mode === "signup"
                      ? ui.createAccountBtn
                      : ui.signInBtn}
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        <div className="hidden lg:block" />
      </main>
    </div>
  );
}
