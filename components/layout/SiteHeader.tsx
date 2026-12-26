import Image from "next/image";
import Link from "next/link";
import { SITE_INFO, TOP_BAR_LINKS } from "@/constants/site";
import {
  DownloadIcon,
  ExternalLinkIcon,
  PhoneIcon,
} from "@/components/shared/Icons";
import { BulkSmsDropdown } from "@/components/layout/BulkSmsDropdown";
import { MobileTopBar } from "@/components/layout/MobileTopBar";

export function SiteHeader() {
  return (
    <header id="header" className="w-full">
      {/* Mobile / Tablet compact collapsible utility bar */}
      <MobileTopBar />

      {/* Desktop Top Bar */}
      <div className="hidden bg-gradient-to-r from-brand-blue-deep via-brand-blue to-brand-blue-deep text-white lg:block">
        <div className="site-container flex items-center justify-between gap-4 py-1.5 text-[12.5px]">
          <p className="font-medium leading-none tracking-wide">
            {SITE_INFO.isoBadge}
          </p>
          <div className="flex items-center gap-3">
            {TOP_BAR_LINKS.map((link) => (
              <span
                key={link.label}
                className="inline-flex items-center gap-3 leading-none"
              >
                <Link
                  href={link.href}
                  className="whitespace-nowrap text-white/90 transition-colors hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
                <span className="text-white/35" aria-hidden="true">
                  |
                </span>
              </span>
            ))}
            <BulkSmsDropdown />
          </div>
        </div>
      </div>

      {/* Desktop Middle Brand Bar (on mobile/tablet, real brand logo lives inside the sticky nav) */}
      <div className="hidden border-b border-slate-200/80 bg-white py-4 lg:block">
        <div className="site-container flex items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={`${SITE_INFO.name} home`}
            className="shrink-0 transition-opacity hover:opacity-95"
          >
            <Image
              src={SITE_INFO.logoPath}
              alt={SITE_INFO.name}
              width={350}
              height={80}
              preload
              className="h-auto w-[260px] xl:w-[330px]"
            />
          </Link>

          <div className="flex items-center justify-end gap-3 xl:gap-4">
            <a
              href={SITE_INFO.primaryPhoneHref}
              className="group flex shrink-0 items-center gap-2.5 rounded-xl border border-slate-200/90 bg-surface-light px-3 py-2 transition-colors hover:border-brand-blue/30 hover:bg-brand-blue/[0.04] xl:gap-3 xl:px-3.5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white xl:h-9 xl:w-9">
                <PhoneIcon className="h-4 w-4 xl:h-[18px] xl:w-[18px]" />
              </span>
              <div className="leading-tight">
                <span className="block whitespace-nowrap text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Call us Today
                </span>
                <span className="block whitespace-nowrap text-[13.5px] font-extrabold text-brand-navy xl:text-[14.5px]">
                  {SITE_INFO.primaryPhone}
                </span>
              </div>
            </a>

            <Link
              href={SITE_INFO.utilitySoftwareHref}
              className="group inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-brand-blue/25 bg-white px-3.5 py-2 text-xs font-semibold text-brand-navy shadow-xs transition-all hover:border-brand-blue hover:bg-brand-blue hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue xl:px-4 xl:text-[13px]"
            >
              <DownloadIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Download Utility Software</span>
            </Link>

            <a
              href={SITE_INFO.bulkSmsPanelHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-brand-orange to-brand-orange-hover px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-brand-orange/25 transition-all hover:-translate-y-px hover:shadow-md hover:shadow-brand-orange/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue xl:px-4 xl:text-[13px]"
            >
              <span>Bulk SMS Panel</span>
              <ExternalLinkIcon className="h-3.5 w-3.5 opacity-90 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
