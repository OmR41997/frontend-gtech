import Image from "next/image";
import Link from "next/link";
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SECURITY_LINKS,
  SITE_INFO,
  SOCIAL_LINKS,
} from "@/constants/site";
import {
  ArrowRightIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SocialIcon,
} from "@/components/shared/Icons";
import { AdminStatusLink } from "@/components/layout/AdminStatusLink";

export function SiteFooter() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-gradient-to-b from-secondary via-secondary to-secondary-deep text-slate-300"
    >
      {/* Crisp brand-colored top accent bar matching logo blue & orange */}
      <div aria-hidden="true" className="relative z-10 flex h-[3px] w-full">
        <span className="h-full flex-1 bg-primary" />
        <span className="h-full w-32 bg-accent sm:w-52" />
      </div>

      {/* Subtle precision grid & decorative radial lighting */}
      <div
        aria-hidden="true"
        className="security-grid-bg pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="site-container relative z-10 pt-12 pb-10 sm:pt-14 sm:pb-12">
        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${SITE_INFO.name} home`}
              className="inline-block transition-opacity hover:opacity-90"
            >
              <Image
                src={SITE_INFO.logoFooterPath}
                alt={SITE_INFO.name}
                width={350}
                height={80}
                className="mb-4 h-auto w-[210px]"
              />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-300/85">
              Complete Security &amp; Surveillance Solutions with 15+ years of
              trust in Bilaspur—specializing in CCTV cameras, biometric systems,
              intercoms, and video door phones for homes, offices, and
              institutions.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold tracking-[0.08em] text-slate-200 uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              {SITE_INFO.isoBadge}
            </div>

            <ul className="mt-6 flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.id}>
                  <Link
                    href={social.href}
                    aria-label={social.label}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h5 className="relative mb-5 pb-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase">
              Quick Links
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-8 rounded-full bg-accent"
              />
            </h5>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-slate-300/85 transition-colors hover:text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-slate-500 transition-all group-hover:w-2 group-hover:bg-accent"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Security Products */}
          <div className="lg:col-span-3">
            <h5 className="relative mb-5 pb-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase">
              Security Products
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-8 rounded-full bg-accent"
              />
            </h5>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_SECURITY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-slate-300/85 transition-colors hover:text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-slate-500 transition-all group-hover:w-2 group-hover:bg-primary"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/products#hardware"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-tint/90 transition-colors hover:text-accent"
            >
              View all security products
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h5 className="relative mb-5 pb-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase">
              Contact Info
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-8 rounded-full bg-accent"
              />
            </h5>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xs">
              <ul className="space-y-4 text-sm text-slate-300/90">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <MapPinIcon className="h-4 w-4" />
                  </span>
                  <span className="leading-relaxed">{SITE_INFO.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-sky-300">
                    <PhoneIcon className="h-4 w-4" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-1 self-center">
                    {SITE_INFO.phones
                      .split(",")
                      .map((phone) => phone.trim())
                      .filter(Boolean)
                      .map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="whitespace-nowrap transition-colors hover:text-white"
                        >
                          {phone}
                        </a>
                      ))}
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-sky-300">
                    <MailIcon className="h-4 w-4" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-1 self-center">
                    {SITE_INFO.emails
                      .split(",")
                      .map((email) => email.trim())
                      .filter(Boolean)
                      .map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="break-all transition-colors hover:text-white"
                        >
                          {email}
                        </a>
                      ))}
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-white/10 bg-secondary-deep/90 py-4">
        <div className="site-container flex flex-col items-center justify-between gap-3 text-xs text-slate-400 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center lg:justify-start lg:text-left">
            <span>{SITE_INFO.copyright}</span>
            <span
              aria-hidden="true"
              className="hidden text-slate-600 sm:inline"
            >
              ·
            </span>
            <span className="text-slate-400/90">
              Crafted by:{" "}
              <Link
                href="https://www.ezsofttech.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-200 transition-colors hover:text-accent"
              >
                EZ Softech
              </Link>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/disclaimer"
              className="transition-colors hover:text-white"
            >
              Disclaimer
            </Link>
            <Link
              href="/sitemap"
              className="transition-colors hover:text-white"
            >
              Sitemap
            </Link>
            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-white/15 sm:inline-block"
            />
            <AdminStatusLink />
          </div>
        </div>
      </div>
    </footer>
  );
}
