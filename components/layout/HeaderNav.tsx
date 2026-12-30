"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV_ITEMS, SITE_INFO } from "@/constants/site";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
} from "@/components/shared/Icons";

export function HeaderNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(
    null,
  );
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 72);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function isActiveRoute(href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function toggleMobileSubmenu(label: string) {
    setExpandedMobileItem((prev) => (prev === label ? null : label));
  }

  function closeMobileMenu() {
    setMobileOpen(false);
    setExpandedMobileItem(null);
  }

  return (
    <>
      {/* Tier 1: Top Branding & Contact Strip (matching mockup cover layout) */}
      <div className="w-full border-b border-white/10 bg-[#051222]">
        <div className="site-container flex h-[68px] items-center justify-between gap-4 sm:h-[78px] lg:h-[86px]">
          {/* Company Logo */}
          <Link
            href="/"
            aria-label={`${SITE_INFO.name} home`}
            className="flex shrink-0 items-center transition-opacity hover:opacity-90"
          >
            <Image
              src={SITE_INFO.logoFooterPath}
              alt={SITE_INFO.name}
              width={360}
              height={84}
              preload
              className="h-9 w-auto max-w-[205px] object-contain sm:h-12 sm:max-w-none lg:h-[56px]"
            />
          </Link>

          {/* Desktop Contact Info */}
          <div className="hidden items-center gap-5 md:flex lg:gap-7">
            <a
              href={SITE_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-200 transition-colors hover:text-white"
            >
              <PhoneIcon className="h-4 w-4 text-accent" />
              <span className="whitespace-nowrap">{SITE_INFO.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.primaryEmail}`}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-200 transition-colors hover:text-white"
            >
              <MailIcon className="h-4 w-4 text-accent" />
              <span className="whitespace-nowrap">{SITE_INFO.primaryEmail}</span>
            </a>
            <Link
              href="/contact"
              className="hidden items-center gap-2 text-[13px] font-medium text-slate-200 transition-colors hover:text-white xl:inline-flex"
            >
              <MapPinIcon className="h-4 w-4 shrink-0 text-accent" />
              <span className="whitespace-nowrap">Bilaspur (CG), 495001</span>
            </Link>
          </div>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-accent px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            {mobileOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Tier 2: Sticky Deep Navy Navigation Bar (exact unmodified MAIN_NAV_ITEMS) */}
      <header
        className={`sticky top-0 z-50 w-full border-b border-white/10 bg-[#0a233f]/95 text-white backdrop-blur-md transition-shadow duration-200 ${
          isScrolled ? "shadow-[0_8px_28px_rgba(0,0,0,0.45)]" : ""
        }`}
      >
        <div className="site-container relative">
          <nav
            aria-label="Main navigation"
            className="hidden h-[54px] items-center justify-between gap-2 lg:flex"
          >
            {/* Left Nav Items — all items from HEAD untouched */}
            <ul className="flex flex-nowrap items-center gap-0.5 xl:gap-1">
              {MAIN_NAV_ITEMS.filter((item) => item.href !== "/contact").map(
                (item) => {
                  const hasDropdown = Boolean(item.children?.length);
                  const hasMegaMenu = Boolean(item.megaMenu?.length);
                  const active = isActiveRoute(item.href);

                  return (
                    <li
                      key={item.label}
                      className={`group shrink-0 py-1.5 ${
                        hasMegaMenu ? "static" : "relative"
                      }`}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-2 text-[12.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent xl:px-3 xl:text-[13px] ${
                          active
                            ? "bg-accent font-semibold text-white shadow-xs"
                            : "text-white/92 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {item.label}
                        {hasDropdown || hasMegaMenu ? (
                          <ChevronDownIcon className="h-3 w-3 shrink-0 opacity-80 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180 xl:h-3.5 xl:w-3.5" />
                        ) : null}
                      </Link>

                      {/* Standard Dropdown */}
                      {hasDropdown && item.children ? (
                        <div className="invisible absolute left-0 top-full z-50 w-[268px] translate-y-1 pt-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                          <ul className="overflow-hidden rounded-xl border border-white/15 bg-[#0b213a] p-1.5 shadow-[0_18px_42px_-12px_rgba(0,0,0,0.65)]">
                            {item.children.map((child) => {
                              const childActive = pathname === child.href;
                              return (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    className={`block rounded-lg px-3.5 py-2.5 text-[13px] transition-colors ${
                                      childActive
                                        ? "bg-accent/20 font-semibold text-accent"
                                        : "text-slate-200 hover:bg-white/10 hover:text-white"
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ) : null}

                      {/* Products Mega Menu */}
                      {hasMegaMenu && item.megaMenu ? (
                        <div className="invisible absolute left-4 right-4 top-full z-50 translate-y-1 pt-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:left-6 sm:right-6 lg:left-8 lg:right-8">
                          <div className="max-h-[75vh] overflow-y-auto rounded-xl border border-white/15 bg-[#0b213a] shadow-[0_22px_52px_-14px_rgba(0,0,0,0.7)]">
                            <div className="grid grid-cols-3 divide-x divide-white/10 p-6">
                              {item.megaMenu.map((column) => (
                                <div
                                  key={column.heading}
                                  className="px-6 first:pl-0 last:pr-0"
                                >
                                  <p className="mb-3 border-b border-white/10 pb-2 text-xs font-bold uppercase tracking-[0.08em] text-[#5cb0ff]">
                                    {column.heading}
                                  </p>
                                  <ul className="space-y-0.5">
                                    {column.items.map((link) => {
                                      const linkActive = pathname === link.href;
                                      return (
                                        <li key={link.label}>
                                          <Link
                                            href={link.href}
                                            className={`block rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${
                                              linkActive
                                                ? "bg-accent/20 font-semibold text-accent"
                                                : "text-slate-300 hover:bg-white/10 hover:text-white"
                                            }`}
                                          >
                                            {link.label}
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </div>

                            <div className="flex items-center justify-between border-t border-white/10 bg-[#08192c] px-6 py-3.5">
                              <span className="text-xs font-medium text-slate-400">
                                16 Business Software Suites &amp; 8 Security &amp;
                                IT Hardware Products
                              </span>
                              <Link
                                href="/products"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
                              >
                                Browse All Products
                                <ArrowRightIcon className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                },
              )}
            </ul>

            {/* Right CTA matching mockup outlined orange button */}
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-accent px-3.5 py-1.5 text-[12.5px] font-semibold text-accent transition-colors hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent xl:px-4 xl:text-[13px]"
            >
              Contact Us
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </nav>

          {/* Mobile / Tablet Navigation Drawer */}
          {mobileOpen ? (
            <div className="max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-white/10 pb-5 pt-3 lg:hidden">
              <div className="mb-3 flex flex-wrap gap-3 px-1 text-xs text-slate-200 md:hidden">
                <a
                  href={SITE_INFO.primaryPhoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <PhoneIcon className="h-3.5 w-3.5 text-accent" />
                  {SITE_INFO.primaryPhone}
                </a>
                <a
                  href={`mailto:${SITE_INFO.primaryEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <MailIcon className="h-3.5 w-3.5 text-accent" />
                  {SITE_INFO.primaryEmail}
                </a>
              </div>

              <ul className="space-y-1">
                {MAIN_NAV_ITEMS.map((item) => {
                  const subItems = item.children ?? [];
                  const megaColumns = item.megaMenu ?? [];
                  const hasExpandable =
                    subItems.length > 0 || megaColumns.length > 0;
                  const isExpanded = expandedMobileItem === item.label;
                  const active = isActiveRoute(item.href);

                  return (
                    <li key={item.label} className="rounded-lg bg-white/[0.06]">
                      <div className="flex items-center justify-between gap-2 px-3">
                        <Link
                          href={item.href}
                          onClick={closeMobileMenu}
                          aria-current={active ? "page" : undefined}
                          className={`block flex-1 py-2.5 text-sm font-medium transition-colors ${
                            active
                              ? "font-semibold text-accent"
                              : "text-slate-100 hover:text-white"
                          }`}
                        >
                          {item.label}
                        </Link>
                        {hasExpandable ? (
                          <button
                            type="button"
                            onClick={() => toggleMobileSubmenu(item.label)}
                            aria-expanded={isExpanded}
                            aria-label={`Toggle ${item.label} submenu`}
                            className="cursor-pointer rounded-md p-2 text-slate-300 hover:bg-white/10 hover:text-white"
                          >
                            <ChevronDownIcon
                              className={`h-4 w-4 transition-transform duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        ) : null}
                      </div>

                      {isExpanded && subItems.length > 0 ? (
                        <ul className="space-y-0.5 border-t border-white/10 px-3 py-2">
                          {subItems.map((child) => (
                            <li key={child.label}>
                              <Link
                                href={child.href}
                                onClick={closeMobileMenu}
                                className="block rounded-md px-2.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {isExpanded && megaColumns.length > 0 ? (
                        <div className="space-y-3 border-t border-white/10 px-3 py-3">
                          {megaColumns.map((column) => (
                            <div key={column.heading}>
                              <p className="mb-1 px-2 text-[11px] font-bold uppercase tracking-wider text-accent">
                                {column.heading}
                              </p>
                              <ul className="space-y-0.5">
                                {column.items.map((link) => (
                                  <li key={link.label}>
                                    <Link
                                      href={link.href}
                                      onClick={closeMobileMenu}
                                      className="block rounded-md px-2.5 py-1.5 text-xs text-slate-300 hover:bg-white/10 hover:text-white"
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>

              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-md bg-accent px-4 py-3 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                Contact Us
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          ) : null}
        </div>
      </header>
    </>
  );
}
