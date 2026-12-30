import Link from "next/link";
import { SITE_INFO } from "@/constants/site";
import { ArrowRightIcon, PhoneIcon } from "@/components/shared/Icons";

export function SoftwareProductsSection() {
  return (
    <section
      id="consultation"
      aria-label="Free security consultation"
      className="relative overflow-hidden border-y border-white/10 bg-gradient-to-br from-[#08213d] via-[#0d3057] to-[#081d35] py-12 text-white sm:py-14"
    >
      {/* Subtle grid & ambient lighting */}
      <div
        aria-hidden="true"
        className="security-grid-bg pointer-events-none absolute inset-0 opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-accent/15 blur-[80px]"
      />

      {/* Faint CCTV camera watermark top-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 90"
        fill="currentColor"
        className="pointer-events-none absolute top-0 right-4 h-28 w-44 text-white/[0.06]"
      >
        <path d="M18 16h92l26 24-12 20-26-4H44L18 32V16Z" />
        <path d="M126 30h34v18h-22l-12-18Z" />
        <path d="M148 48h10v38h-10V48Z" />
        <rect x="132" y="80" width="42" height="8" rx="3" />
      </svg>

      <div className="site-container relative z-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-2 flex items-center gap-3 text-xs font-bold tracking-[0.12em] text-slate-200 uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-[2.5px] w-10 rounded-full bg-accent"
              />
              Get Protected Today
            </p>
            <h2 className="text-2xl leading-tight font-bold tracking-[-0.02em] text-white sm:text-3xl lg:text-[34px]">
              Secure Your Business Today
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Get the right CCTV, IP surveillance, biometric, or video door
              phone solution for your home, office, or organization in Bilaspur.
            </p>
            <p className="mt-3 text-xs text-slate-400">
              Need business software too?{" "}
              <Link
                href="/products#software"
                className="font-semibold text-[#5cb0ff] underline-offset-2 transition-colors hover:text-white hover:underline"
              >
                Browse software products →
              </Link>
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(242,101,19,0.7)] transition-colors hover:bg-accent-hover"
            >
              Get a Free Consultation
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <a
              href={SITE_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <PhoneIcon className="h-4 w-4 text-accent" />
              {SITE_INFO.primaryPhone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
