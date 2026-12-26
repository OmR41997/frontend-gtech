import Image from "next/image";
import Link from "next/link";
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SOFTWARE_LINKS,
  SITE_INFO,
  SOCIAL_LINKS,
} from "@/constants/site";
import { SocialIcon } from "@/components/shared/Icons";

export function SiteFooter() {
  return (
    <footer id="footer" className="relative bg-footer-dark text-slate-300">
      {/* Subtle brand top accent line */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-brand-blue via-brand-orange to-brand-blue"
      />

      <div className="site-container pb-12 pt-14">
        <div className="grid grid-cols-1 items-start gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-3">
            <Link href="/" aria-label={`${SITE_INFO.name} home`} className="inline-block">
              <Image
                src={SITE_INFO.logoFooterPath}
                alt={SITE_INFO.name}
                width={350}
                height={80}
                className="mb-4 h-auto w-[225px]"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300/90">
              GTECH IT WORLD is a software company in Bilaspur working on
              extensive projects in Software Development, Website Designing, Web
              Development, Mobile Apps, and Security Systems.
            </p>
            <div className="mt-6">
              <h5 className="mb-3 text-xs font-bold uppercase tracking-widest text-white/90">
                Connect With Us
              </h5>
              <ul className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    <Link
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition-all hover:-translate-y-0.5 hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                    >
                      <SocialIcon id={social.id} className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h5 className="mb-4 border-b border-white/10 pb-2.5 text-xs font-bold uppercase tracking-widest text-white">
              Quick Links
            </h5>
            <ul className="space-y-2 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li
                  key={link.label}
                  className="border-b border-dashed border-white/[0.08] pb-2"
                >
                  <Link
                    href={link.href}
                    className="inline-block text-slate-300/90 transition-all hover:translate-x-1 hover:text-brand-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Software Products */}
          <div className="lg:col-span-4">
            <h5 className="mb-4 border-b border-white/10 pb-2.5 text-xs font-bold uppercase tracking-widest text-white">
              Software Products
            </h5>
            <ul className="space-y-2 text-sm">
              {FOOTER_SOFTWARE_LINKS.map((link) => (
                <li
                  key={link.label}
                  className="border-b border-dashed border-white/[0.08] pb-2"
                >
                  <Link
                    href={link.href}
                    className="inline-block text-slate-300/90 transition-all hover:translate-x-1 hover:text-brand-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h5 className="mb-4 border-b border-white/10 pb-2.5 text-xs font-bold uppercase tracking-widest text-white">
              Contact Info
            </h5>
            <ul className="space-y-3 text-sm text-slate-300/90">
              <li className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                  Address
                </span>
                <span className="mt-1 block leading-relaxed">{SITE_INFO.address}</span>
              </li>
              <li className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                  Mobile
                </span>
                <a
                  href={SITE_INFO.primaryPhoneHref}
                  className="mt-1 block hover:text-white"
                >
                  {SITE_INFO.phones}
                </a>
              </li>
              <li className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                  Email
                </span>
                <a
                  href={`mailto:${SITE_INFO.primaryEmail}`}
                  className="mt-1 block break-words hover:text-white"
                >
                  {SITE_INFO.emails}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/5 bg-footer-darker py-4">
        <div className="site-container flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-center text-xs text-slate-400 sm:text-left">
            {SITE_INFO.copyright}
          </p>
          <p className="text-center text-xs font-medium text-slate-400">
            {SITE_INFO.tagline}
          </p>
          <ul className="flex items-center gap-2">
            {SOCIAL_LINKS.map((social) => (
              <li key={`bottom-${social.id}`}>
                <Link
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-white/5 text-slate-300 transition-colors hover:bg-brand-orange hover:text-white"
                >
                  <SocialIcon id={social.id} className="h-3 w-3" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
