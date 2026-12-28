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

      {/* Desktop Top Utility Bar grounded in Logo Charcoal (#1B242E) */}
      <div className="hidden bg-secondary text-slate-200 lg:block">
        <div className="site-container flex h-10 items-center justify-between gap-4 text-[12px]">
          <div className="flex items-center gap-4">
            <span className="font-medium tracking-wide text-slate-200">
              {SITE_INFO.isoBadge}
            </span>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <a
              href={SITE_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-slate-200 transition-colors hover:text-white"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-accent" />
              {SITE_INFO.primaryPhone}
            </a>
          </div>

          <div className="flex items-center gap-4">
            {TOP_BAR_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="whitespace-nowrap text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}

            <span className="text-white/20" aria-hidden="true">
              |
            </span>

            <Link
              href={SITE_INFO.utilitySoftwareHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-slate-200 transition-colors hover:text-white"
            >
              <DownloadIcon className="h-3.5 w-3.5 text-slate-300" />
              Utility Software
            </Link>

            <a
              href={SITE_INFO.bulkSmsPanelHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-slate-200 transition-colors hover:text-white"
            >
              SMS Panel
              <ExternalLinkIcon className="h-3 w-3 opacity-75" />
            </a>

            <BulkSmsDropdown />
          </div>
        </div>
      </div>
    </header>
  );
}
