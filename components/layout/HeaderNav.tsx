"use client";

import { useEffect, useState } from "react";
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
      setIsScrolled(window.scrollY > 110);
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
    <div
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/10 bg-brand-navy/95 shadow-[0_10px_30px_rgba(6,43,59,0.32)] backdrop-blur-md"
          : "bg-brand-navy shadow-md"
      }`}
    >
      {/* Subtle top brand gradient bar */}
      <div
        aria-hidden="true"
        className={`h-[2px] w-full bg-gradient-to-r from-brand-blue via-brand-orange to-brand-blue transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-60"
        }`}
      />

      <div className="site-container relative">
        <nav
          aria-label="Main navigation"
          className="flex min-h-[54px] items-center justify-between gap-4"
        >
          {/* Mobile Brand Label + Menu Toggle */}
          <Link
            href="/"
            className="flex items-center gap-2 py-2.5 text-sm font-bold tracking-wide text-white lg:hidden"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-brand-orange text-xs font-extrabold text-white">
              G
            </span>
            <span>{SITE_INFO.name}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange lg:hidden"
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            {mobileOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>

          {/* Desktop Navigation */}
          <ul className="hidden flex-1 flex-nowrap items-center justify-between gap-0.5 lg:flex xl:justify-start xl:gap-1">
            {MAIN_NAV_ITEMS.map((item) => {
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
                    className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2.5 text-[12px] font-semibold leading-none tracking-[0.01em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange xl:px-3 xl:text-[13px] ${
                      active
                        ? "bg-white/10 text-white after:absolute after:bottom-0 after:left-2.5 after:right-2.5 after:h-[2.5px] after:rounded-full after:bg-brand-orange"
                        : "text-white/90 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {hasDropdown || hasMegaMenu ? (
                      <ChevronDownIcon className="h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                    ) : null}
                  </Link>

                  {hasDropdown && item.children ? (
                    <ul className="invisible absolute left-0 top-full z-50 min-w-[260px] translate-y-1.5 overflow-hidden rounded-b-xl border border-t-2 border-white/10 border-t-brand-orange bg-brand-navy/98 py-1.5 opacity-0 shadow-2xl backdrop-blur-md transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      {item.children.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              className={`flex items-center justify-between gap-2 px-4 py-2.5 text-[13px] transition-all duration-150 ${
                                childActive
                                  ? "bg-brand-blue/40 font-semibold text-white"
                                  : "text-white/90 hover:bg-white/10 hover:pl-5 hover:text-brand-orange"
                              }`}
                            >
                              <span>{child.label}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}

                  {hasMegaMenu && item.megaMenu ? (
                    <div className="invisible absolute left-4 right-4 top-full z-50 translate-y-1.5 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:left-6 sm:right-6 lg:left-8 lg:right-8">
                      <div className="overflow-hidden rounded-b-xl border border-t-2 border-white/10 border-t-brand-orange bg-brand-navy/98 shadow-2xl backdrop-blur-md">
                        <div className="grid grid-cols-3 divide-x divide-white/10 p-6">
                          {item.megaMenu.map((column) => (
                            <div
                              key={column.heading}
                              className="px-5 first:pl-0 last:pr-0"
                            >
                              <p className="mb-3 flex items-center gap-2 border-b border-white/15 pb-2 text-xs font-bold uppercase tracking-wider text-brand-orange">
                                <span
                                  className="h-1.5 w-1.5 rounded-full bg-brand-orange"
                                  aria-hidden="true"
                                />
                                {column.heading}
                              </p>
                              <ul className="space-y-0.5">
                                {column.items.map((link) => {
                                  const linkActive = pathname === link.href;
                                  return (
                                    <li key={link.label}>
                                      <Link
                                        href={link.href}
                                        className={`block rounded px-2 py-1.5 text-[13px] transition-all duration-150 ${
                                          linkActive
                                            ? "bg-brand-blue/40 font-semibold text-white"
                                            : "text-white/90 hover:bg-white/10 hover:pl-3 hover:text-white"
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

                        <div className="flex items-center justify-between border-t border-white/10 bg-white/5 px-6 py-3">
                          <span className="text-xs text-white/80">
                            16 ready-to-deploy Software Suites &amp; 8 Hardware
                            Products
                          </span>
                          <Link
                            href="/products"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange transition-colors hover:text-white"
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
            })}
          </ul>

          {/* Right-side CTA button on wide screens to balance the bar */}
          <Link
            href="/contact"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-orange px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-sm transition-all duration-200 hover:bg-brand-orange-hover hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white xl:inline-flex"
          >
            Get Quote
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileOpen ? (
          <div className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-white/15 pb-4 pt-2 lg:hidden">
            <ul className="space-y-1">
              {MAIN_NAV_ITEMS.map((item) => {
                const subItems = item.children ?? [];
                const megaColumns = item.megaMenu ?? [];
                const hasExpandable =
                  subItems.length > 0 || megaColumns.length > 0;
                const isExpanded = expandedMobileItem === item.label;
                const active = isActiveRoute(item.href);

                return (
                  <li key={item.label} className="rounded-md bg-white/[0.03]">
                    <div className="flex items-center justify-between gap-2 px-2">
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        aria-current={active ? "page" : undefined}
                        className={`block flex-1 py-2.5 text-sm font-medium transition-colors hover:text-brand-orange ${
                          active ? "font-semibold text-brand-orange" : "text-white"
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
                          className="cursor-pointer rounded p-2 text-white/90 hover:bg-white/10 hover:text-brand-orange"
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
                      <ul className="space-y-0.5 border-t border-white/10 px-4 py-2">
                        {subItems.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              onClick={closeMobileMenu}
                              className="block rounded px-2 py-1.5 text-xs text-white/85 hover:bg-white/10 hover:text-brand-orange"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {isExpanded && megaColumns.length > 0 ? (
                      <div className="space-y-3 border-t border-white/10 px-4 py-3">
                        {megaColumns.map((column) => (
                          <div key={column.heading}>
                            <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                              {column.heading}
                            </p>
                            <ul className="space-y-0.5 pl-2">
                              {column.items.map((link) => (
                                <li key={link.label}>
                                  <Link
                                    href={link.href}
                                    onClick={closeMobileMenu}
                                    className="block rounded px-2 py-1 text-xs text-white/85 hover:bg-white/10 hover:text-brand-orange"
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
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md bg-brand-orange px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white hover:bg-brand-orange-hover"
            >
              Get Quote
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
