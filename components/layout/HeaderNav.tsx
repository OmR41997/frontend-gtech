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
  MenuIcon,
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
      setIsScrolled(window.scrollY > 8);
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
    <header
      className={`sticky top-0 z-50 w-full border-b border-border bg-white transition-shadow duration-200 ${
        isScrolled ? "shadow-[0_4px_20px_rgba(27,36,46,0.08)]" : ""
      }`}
    >
      <div className="site-container relative">
        <nav
          aria-label="Main navigation"
          className="flex h-[70px] items-center justify-between gap-4 lg:h-[78px]"
        >
          {/* Original Company Logo */}
          <Link
            href="/"
            aria-label={`${SITE_INFO.name} home`}
            className="flex shrink-0 items-center transition-opacity hover:opacity-90"
          >
            <Image
              src={SITE_INFO.logoPath}
              alt={SITE_INFO.name}
              width={350}
              height={80}
              preload
              className="h-8 w-auto max-w-[185px] object-contain sm:h-10 sm:max-w-none lg:h-[46px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden flex-nowrap items-center gap-0.5 lg:flex">
            {MAIN_NAV_ITEMS.filter((item) => item.href !== "/contact").map(
              (item) => {
                const hasDropdown = Boolean(item.children?.length);
                const hasMegaMenu = Boolean(item.megaMenu?.length);
                const active = isActiveRoute(item.href);

                return (
                  <li
                    key={item.label}
                    className={`group shrink-0 py-3 ${
                      hasMegaMenu ? "static" : "relative"
                    }`}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:px-3 xl:text-[13.5px] ${
                        active
                          ? "font-semibold text-primary"
                          : "text-text hover:bg-surface hover:text-primary"
                      }`}
                    >
                      {item.label}
                      {hasDropdown || hasMegaMenu ? (
                        <ChevronDownIcon className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                      ) : null}
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full bg-accent xl:left-3 xl:right-3"
                        />
                      ) : null}
                    </Link>

                    {/* Standard Dropdown */}
                    {hasDropdown && item.children ? (
                      <div className="invisible absolute left-0 top-full z-50 w-[268px] translate-y-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                        <ul className="overflow-hidden rounded-xl border border-border bg-white p-1.5 shadow-[0_14px_38px_-10px_rgba(27,36,46,0.16)]">
                          {item.children.map((child) => {
                            const childActive = pathname === child.href;
                            return (
                              <li key={child.label}>
                                <Link
                                  href={child.href}
                                  className={`block rounded-lg px-3.5 py-2.5 text-[13px] transition-colors ${
                                    childActive
                                      ? "bg-primary-tint font-semibold text-primary"
                                      : "text-text hover:bg-surface hover:text-primary"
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
                      <div className="invisible absolute left-4 right-4 top-full z-50 translate-y-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:left-6 sm:right-6 lg:left-8 lg:right-8">
                        <div className="max-h-[75vh] overflow-y-auto rounded-xl border border-border bg-white shadow-[0_20px_50px_-14px_rgba(27,36,46,0.18)]">
                          <div className="grid grid-cols-3 divide-x divide-border p-6">
                            {item.megaMenu.map((column) => (
                              <div
                                key={column.heading}
                                className="px-6 first:pl-0 last:pr-0"
                              >
                                <p className="mb-3 border-b border-border pb-2 text-xs font-bold uppercase tracking-[0.08em] text-primary">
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
                                              ? "bg-primary-tint font-semibold text-primary"
                                              : "text-text-muted hover:bg-surface hover:text-primary"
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

                          <div className="flex items-center justify-between border-t border-border bg-surface px-6 py-3.5">
                            <span className="text-xs font-medium text-text-muted">
                              16 Business Software Suites &amp; 8 Security &amp;
                              IT Hardware Products
                            </span>
                            <Link
                              href="/products"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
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

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href="/contact"
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-primary px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:inline-flex"
            >
              Contact Us
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-xs font-semibold text-secondary transition-colors hover:bg-surface-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
            >
              <span>{mobileOpen ? "Close" : "Menu"}</span>
              {mobileOpen ? (
                <CloseIcon className="h-4 w-4" />
              ) : (
                <MenuIcon className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileOpen ? (
          <div className="max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-border pb-5 pt-3 lg:hidden">
            <ul className="space-y-1">
              {MAIN_NAV_ITEMS.map((item) => {
                const subItems = item.children ?? [];
                const megaColumns = item.megaMenu ?? [];
                const hasExpandable =
                  subItems.length > 0 || megaColumns.length > 0;
                const isExpanded = expandedMobileItem === item.label;
                const active = isActiveRoute(item.href);

                return (
                  <li key={item.label} className="rounded-lg bg-surface">
                    <div className="flex items-center justify-between gap-2 px-3">
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        aria-current={active ? "page" : undefined}
                        className={`block flex-1 py-2.5 text-sm font-medium transition-colors ${
                          active
                            ? "font-semibold text-primary"
                            : "text-text hover:text-primary"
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
                          className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-surface-alt hover:text-secondary"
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
                      <ul className="space-y-0.5 border-t border-border px-3 py-2">
                        {subItems.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              onClick={closeMobileMenu}
                              className="block rounded-md px-2.5 py-2 text-xs font-medium text-text-muted hover:bg-white hover:text-primary"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {isExpanded && megaColumns.length > 0 ? (
                      <div className="space-y-3 border-t border-border px-3 py-3">
                        {megaColumns.map((column) => (
                          <div key={column.heading}>
                            <p className="mb-1 px-2 text-[11px] font-bold uppercase tracking-wider text-primary">
                              {column.heading}
                            </p>
                            <ul className="space-y-0.5">
                              {column.items.map((link) => (
                                <li key={link.label}>
                                  <Link
                                    href={link.href}
                                    onClick={closeMobileMenu}
                                    className="block rounded-md px-2.5 py-1.5 text-xs text-text-muted hover:bg-white hover:text-primary"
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
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              Contact Us
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
