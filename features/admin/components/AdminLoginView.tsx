"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRightIcon,
  EyeIcon,
  MailIcon,
  ShieldCheckIcon,
} from "@/components/shared/Icons";
import { SITE_INFO } from "@/constants/site";
import { getApiErrorMessage } from "@/services/api-error";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { AlertCircleIcon, EyeOffIcon, LockIcon } from "./ui/AdminIcons";

export function AdminLoginView({ redirectTo = "/admin" }: { redirectTo?: string }) {
  const { login } = useAdminAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handlePasswordKey(event: KeyboardEvent<HTMLInputElement>) {
    setCapsLock(event.getModifierState("CapsLock"));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Please enter both your email address and password.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await login(email.trim(), password);
      router.replace(redirectTo);
    } catch (err) {
      setError(getApiErrorMessage(err, "Invalid email or password."));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen w-full bg-[#f5f7fa] lg:h-screen lg:grid-cols-12 lg:overflow-hidden">
      {/* Left Minimal Brand Panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#0f1720] p-10 text-white lg:col-span-6 lg:flex xl:p-14">
        {/* Soft ambient glow & delicate dot matrix */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 20% 22%, rgba(24, 112, 184, 0.34), transparent 54%), radial-gradient(ellipse at 85% 82%, rgba(224, 88, 16, 0.2), transparent 48%), radial-gradient(rgba(255, 255, 255, 0.055) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 26px 26px",
          }}
        />
        {/* Decorative subtle concentric rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -bottom-32 h-[420px] w-[420px] rounded-full border border-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-16 h-[280px] w-[280px] rounded-full border border-white/[0.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/12 to-transparent"
        />

        {/* Top Logo */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center transition-opacity hover:opacity-90"
          >
            <Image
              src={SITE_INFO.logoFooterPath}
              alt={SITE_INFO.name}
              width={350}
              height={80}
              preload
              className="h-auto w-[176px] object-contain"
            />
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-200 backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Admin Console
          </span>
        </div>

        {/* Clean Center Statement */}
        <div className="relative z-10 max-w-md">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300/90">
            <span
              aria-hidden="true"
              className="h-[2px] w-7 rounded-full bg-accent"
            />
            {SITE_INFO.isoBadge}
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-[1.12] tracking-[-0.03em] text-white xl:text-[46px]">
            Built for clarity.{" "}
            <span className="bg-gradient-to-r from-[#5db3f5] to-[#a9d7fc] bg-clip-text text-transparent">
              Managed with ease.
            </span>
          </h1>

          <p className="mt-4 text-[15px] leading-relaxed text-slate-300/85">
            {SITE_INFO.tagline} Sign in to access your private administrative
            workspace.
          </p>
        </div>

        {/* Bottom Meta */}
        <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-slate-400">
          <span className="inline-flex items-center gap-2 text-slate-300/90">
            <ShieldCheckIcon className="h-4 w-4 text-emerald-400" />
            Encrypted JWT &amp; role-based access
          </span>
          <span>Bilaspur (CG)</span>
        </div>
      </aside>

      {/* Right Authentication Panel */}
      <main className="relative flex flex-col justify-between px-5 py-6 sm:px-8 lg:col-span-6 lg:px-12 xl:px-16">
        {/* Subtle radial tint on light canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 10%, rgba(24, 112, 184, 0.055), transparent 45%)",
          }}
        />

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center lg:hidden">
            <Image
              src={SITE_INFO.logoPath}
              alt={SITE_INFO.name}
              width={350}
              height={80}
              preload
              className="h-auto w-[148px] object-contain"
            />
          </Link>
          <span className="hidden text-xs font-medium text-text-muted lg:inline-block">
            {SITE_INFO.name} · Portal
          </span>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-secondary shadow-2xs transition-all hover:border-primary/40 hover:text-primary"
          >
            Live Site
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Centered Single-Screen Card */}
        <div className="relative z-10 mx-auto w-full max-w-[400px] py-6 lg:py-0">
          <div className="rounded-2xl border border-border/80 bg-white p-7 shadow-[0_24px_60px_-28px_rgba(15,23,32,0.2)] sm:p-8">
            <div className="mb-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-primary/15 bg-primary-tint text-primary">
                <LockIcon className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold tracking-[-0.025em] text-secondary">
                Sign in
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                Enter your administrator credentials to continue.
              </p>
            </div>

            {error ? (
              <div
                role="alert"
                className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50/90 px-3.5 py-2.5 text-[13px] leading-snug text-rose-800"
              >
                <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{error}</span>
              </div>
            ) : null}

            <form
              onSubmit={handleSubmit}
              noValidate
              autoComplete="off"
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1.5 block text-xs font-semibold text-secondary"
                >
                  Email address
                </label>
                <div className="group relative">
                  <MailIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-muted/80 transition-colors group-focus-within:text-primary" />
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="off"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="example@support.com"
                    className="w-full rounded-xl border border-border bg-[#fbfcfe] py-2.5 pr-3.5 pl-10 text-sm text-secondary placeholder:text-text-muted/55 transition-all hover:border-slate-300 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/12 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="admin-password"
                    className="text-xs font-semibold text-secondary"
                  >
                    Password
                  </label>
                  {capsLock ? (
                    <span className="text-[11px] font-medium text-accent">
                      Caps Lock is on
                    </span>
                  ) : null}
                </div>
                <div className="group relative">
                  <LockIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-muted/80 transition-colors group-focus-within:text-primary" />
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onKeyUp={handlePasswordKey}
                    onKeyDown={handlePasswordKey}
                    onBlur={() => setCapsLock(false)}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-border bg-[#fbfcfe] py-2.5 pr-11 pl-10 text-sm text-secondary placeholder:text-text-muted/55 transition-all hover:border-slate-300 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/12 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-alt hover:text-secondary focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    {showPassword ? (
                      <EyeOffIcon className="h-4 w-4" />
                    ) : (
                      <EyeIcon className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-primary to-[#135a96] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(24,112,184,0.8)] transition-all hover:from-[#1b78c4] hover:to-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:translate-y-[0.5px] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRightIcon className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 flex items-center justify-center gap-1.5 border-t border-border/80 pt-4 text-[11px] font-medium text-text-muted">
              <ShieldCheckIcon className="h-3.5 w-3.5 text-primary" />
              Authorized personnel only
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <p className="relative z-10 text-center text-[11px] text-text-muted lg:text-left">
          {SITE_INFO.copyright}
        </p>
      </main>
    </div>
  );
}
