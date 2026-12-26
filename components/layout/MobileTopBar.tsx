"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE_INFO, TOP_BAR_LINKS } from "@/constants/site";
import {
  ChevronDownIcon,
  DownloadIcon,
  ExternalLinkIcon,
  PhoneIcon,
} from "@/components/shared/Icons";

export function MobileTopBar() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-gradient-to-r from-brand-blue-deep via-brand-blue to-brand-blue-deep text-white lg:hidden">
      <div className="site-container flex items-center justify-between gap-2 py-2">
        <p className="truncate text-[11px] font-medium tracking-wide sm:text-xs">
          {SITE_INFO.isoBadge}
        </p>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="mobile-quick-info"
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-semibold leading-none text-white transition-colors hover:bg-white/20"
        >
          <span>{expanded ? "Hide" : "Info"}</span>
          <ChevronDownIcon
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {expanded ? (
        <div
          id="mobile-quick-info"
          className="border-t border-white/15 bg-brand-navy/35 px-4 pb-3.5 pt-3"
        >
          <div className="site-container space-y-3 px-0">
            {/* Call & Primary Actions */}
            <a
              href={SITE_INFO.primaryPhoneHref}
              className="flex items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              <span>Call us Today: {SITE_INFO.primaryPhone}</span>
            </a>

            <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
              <Link
                href={SITE_INFO.utilitySoftwareHref}
                onClick={() => setExpanded(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2 text-[11.5px] font-semibold text-brand-navy"
              >
                <DownloadIcon className="h-3.5 w-3.5" />
                <span>Utility Software</span>
              </Link>
              <a
                href={SITE_INFO.bulkSmsPanelHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setExpanded(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-orange px-3 py-2 text-[11.5px] font-semibold text-white"
              >
                <span>Bulk SMS Panel</span>
                <ExternalLinkIcon className="h-3 w-3" />
              </a>
            </div>

            {/* Legal/Meta links */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t border-white/15 pt-2.5 text-[11.5px] text-white/90">
              {TOP_BAR_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setExpanded(false)}
                  className="hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
