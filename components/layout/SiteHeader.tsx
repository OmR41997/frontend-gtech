import Image from "next/image";
import Link from "next/link";
import { SITE_INFO, TOP_BAR_LINKS } from "@/constants/site";
import { PhoneSquareIcon } from "@/components/shared/Icons";
import { BulkSmsDropdown } from "@/components/layout/BulkSmsDropdown";

export function SiteHeader() {
  return (
    <header id="header" className="w-full">
      {/* Top Bar */}
      <div className="bg-brand-blue text-white">
        <div className="site-container flex flex-col items-center justify-between gap-2 py-2 text-xs sm:flex-row sm:gap-4 sm:py-1.5 sm:text-[13px]">
          <p className="text-center font-medium leading-none tracking-wide sm:text-left">
            {SITE_INFO.isoBadge}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 sm:justify-end">
            {TOP_BAR_LINKS.map((link) => (
              <span
                key={link.label}
                className="inline-flex items-center gap-3 leading-none"
              >
                <Link
                  href={link.href}
                  className="whitespace-nowrap text-white/95 transition-colors hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
                <span
                  className="hidden text-white/50 sm:inline"
                  aria-hidden="true"
                >
                  |
                </span>
              </span>
            ))}
            <BulkSmsDropdown />
          </div>
        </div>
      </div>

      {/* Middle Brand Bar */}
      <div className="bg-surface-light py-3.5">
        <div className="site-container flex flex-col items-center justify-between gap-4 lg:flex-row lg:gap-6">
          <Link
            href="/"
            aria-label={`${SITE_INFO.name} home`}
            className="shrink-0"
          >
            <Image
              src={SITE_INFO.logoPath}
              alt={SITE_INFO.name}
              width={350}
              height={80}
              preload
              className="h-auto w-[250px] sm:w-[300px] lg:w-[320px] xl:w-[340px]"
            />
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 lg:flex-nowrap lg:justify-end">
            <div className="flex shrink-0 items-center gap-2.5">
              <PhoneSquareIcon className="h-9 w-9 shrink-0 text-brand-blue" />
              <div className="leading-tight">
                <a
                  href={SITE_INFO.primaryPhoneHref}
                  className="block whitespace-nowrap text-[11px] font-semibold uppercase tracking-wide text-neutral-600 hover:text-brand-blue"
                >
                  Call us Today !
                </a>
                <a
                  href={SITE_INFO.primaryPhoneHref}
                  className="block whitespace-nowrap text-[15px] font-bold text-neutral-900 hover:text-brand-blue"
                >
                  {SITE_INFO.primaryPhone}
                </a>
              </div>
            </div>

            <Link
              href={SITE_INFO.utilitySoftwareHref}
              className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-md bg-brand-orange px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:text-[13px]"
            >
              Download Utility Software
            </Link>

            <a
              href={SITE_INFO.bulkSmsPanelHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-md bg-brand-orange px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:text-[13px]"
            >
              Bulk SMS Panel
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
