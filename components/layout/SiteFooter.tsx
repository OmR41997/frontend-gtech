import Image from "next/image";
import Link from "next/link";
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SOFTWARE_LINKS,
  SITE_INFO,
  SOCIAL_LINKS,
} from "@/constants/site";
import {
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SocialIcon,
} from "@/components/shared/Icons";
import { AdminStatusLink } from "@/components/layout/AdminStatusLink";

export function SiteFooter() {
  return (
    <footer id="footer" className="bg-secondary text-slate-300">
      {/* Crisp brand-colored top accent bar matching logo blue & orange */}
      <div aria-hidden="true" className="flex h-[3px] w-full">
        <span className="h-full flex-1 bg-primary" />
        <span className="h-full w-32 bg-accent sm:w-52" />
      </div>

      <div className="site-container pb-8 pt-10 sm:pt-12">
        <div className="grid grid-cols-1 items-start gap-8 border-b border-white/10 pb-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${SITE_INFO.name} home`}
              className="inline-block"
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
              trust. Next-Gen CCTV &amp; smart security products for homes,
              offices, and institutions in Bilaspur—plus software &amp; IT
              services.
            </p>
            <ul className="mt-6 flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.id}>
                  <Link
                    href={social.href}
                    aria-label={social.label}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-primary hover:bg-primary hover:text-white"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h5 className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-white">
              Quick Links
            </h5>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-300/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Software Suites */}
          <div className="lg:col-span-3">
            <h5 className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-white">
              Software Products
            </h5>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_SOFTWARE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-300/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h5 className="mb-4 text-xs font-bold uppercase tracking-[0.1em] text-white">
              Contact Info
            </h5>
            <ul className="space-y-3.5 text-sm text-slate-300/85">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="leading-relaxed">{SITE_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a
                  href={SITE_INFO.primaryPhoneHref}
                  className="transition-colors hover:text-white"
                >
                  {SITE_INFO.phones}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a
                  href={`mailto:${SITE_INFO.primaryEmail}`}
                  className="break-words transition-colors hover:text-white"
                >
                  {SITE_INFO.emails}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-secondary-deep py-4">
        <div className="site-container flex flex-col items-center justify-between gap-3 text-xs text-slate-400 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center lg:justify-start lg:text-left">
            <span>{SITE_INFO.copyright}</span>
            <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
              ·
            </span>
            <span className="text-slate-400/90">
              Crafted by:{" "}
              <Link
                href="https://www.ezsofttech.in/"
                className="font-semibold text-slate-200 transition-colors hover:text-primary"
              >
                EZ Softech
              </Link>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="transition-colors hover:text-white">
              Disclaimer
            </Link>
            <Link href="/sitemap" className="transition-colors hover:text-white">
              Sitemap
            </Link>
            <span aria-hidden="true" className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />
            <AdminStatusLink />
          </div>
        </div>
      </div>
    </footer >
  );
}
