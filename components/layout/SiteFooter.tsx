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
    <footer id="footer" className="bg-footer-dark text-neutral-300">
      <div className="site-container pb-10 pt-12">
        <div className="grid grid-cols-1 items-start gap-8 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-3">
            <Link href="/" aria-label={`${SITE_INFO.name} home`}>
              <Image
                src={SITE_INFO.logoFooterPath}
                alt={SITE_INFO.name}
                width={350}
                height={80}
                className="mb-3 h-auto w-[220px]"
              />
            </Link>
            <p className="text-sm leading-relaxed text-neutral-300">
              GTECH IT WORLD is a software company in Bilaspur working on
              extensive projects in Software Development, Website Designing, Web
              Development, Mobile Apps, and Security Systems.
            </p>
            <div className="mt-5">
              <h5 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">
                Connect With Us
              </h5>
              <ul className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    <Link
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-neutral-200 transition-colors hover:bg-brand-orange hover:text-white"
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
            <h5 className="mb-4 border-b border-white/15 pb-2 text-sm font-bold uppercase tracking-wide text-white">
              Quick Links
            </h5>
            <ul className="space-y-2 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li
                  key={link.label}
                  className="border-b border-dashed border-white/10 pb-1.5"
                >
                  <Link
                    href={link.href}
                    className="text-neutral-300 transition-colors hover:text-brand-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Software Products */}
          <div className="lg:col-span-4">
            <h5 className="mb-4 border-b border-white/15 pb-2 text-sm font-bold uppercase tracking-wide text-white">
              Software Products
            </h5>
            <ul className="space-y-2 text-sm">
              {FOOTER_SOFTWARE_LINKS.map((link) => (
                <li
                  key={link.label}
                  className="border-b border-dashed border-white/10 pb-1.5"
                >
                  <Link
                    href={link.href}
                    className="text-neutral-300 transition-colors hover:text-brand-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h5 className="mb-4 border-b border-white/15 pb-2 text-sm font-bold uppercase tracking-wide text-white">
              Contact Info
            </h5>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li className="border-b border-dashed border-white/10 pb-2.5">
                <span className="block font-semibold text-white">Address :</span>
                <span>{SITE_INFO.address}</span>
              </li>
              <li className="border-b border-dashed border-white/10 pb-2.5">
                <span className="block font-semibold text-white">Mobile :</span>
                <span>{SITE_INFO.phones}</span>
              </li>
              <li className="pb-1">
                <span className="block font-semibold text-white">Email :</span>
                <a
                  href={`mailto:${SITE_INFO.primaryEmail}`}
                  className="hover:text-brand-orange"
                >
                  {SITE_INFO.emails}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-footer-darker py-3.5">
        <div className="site-container flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-center text-xs text-neutral-400 sm:text-left">
            {SITE_INFO.copyright}
          </p>
          <ul className="flex items-center gap-2">
            {SOCIAL_LINKS.map((social) => (
              <li key={`bottom-${social.id}`}>
                <Link
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-800 text-neutral-300 transition-colors hover:bg-brand-orange hover:text-white"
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
