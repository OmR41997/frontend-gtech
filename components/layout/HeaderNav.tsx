"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import { PRODUCT_MEGA_MENU, SITE_INFO } from "@/constants/site";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/shared/Icons";

const SERVICES_LINKS = [
  { label: "All Services", href: "/services" },
  { label: "Software Development", href: "/services/software-development" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-development" },
  { label: "Internet Service Provider", href: "/services/internet-service" },
  { label: "Bulk SMS Provider & Reseller", href: "/services/bulk-sms" },
  { label: "Domain & Hosting", href: "/services/domain-hosting" },
  { label: "SEO Services", href: "/services/seo" },
];

interface SearchItem {
  label: string;
  href: string;
  category: string;
}

const ALL_SEARCH_ITEMS: SearchItem[] = [
  ...PRODUCT_MEGA_MENU.flatMap((col) =>
    col.items.map((item) => ({
      label: item.label,
      href: item.href,
      category: col.heading,
    })),
  ),
  ...SERVICES_LINKS.map((item) => ({
    label: item.label,
    href: item.href,
    category: "Services",
  })),
  { label: "Industries & Solutions", href: "/industries", category: "Pages" },
  { label: "Portfolio", href: "/portfolio", category: "Pages" },
  { label: "Our Clientele", href: "/clients", category: "Pages" },
  { label: "About Us", href: "/about-us", category: "Pages" },
  { label: "Contact Us", href: "/contact", category: "Pages" },
  { label: "Career", href: "/career", category: "Pages" },
];

export function HeaderNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(
    null,
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 12);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const frame = requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchOpen]);

  const filteredSearchItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return ALL_SEARCH_ITEMS.slice(0, 8);
    return ALL_SEARCH_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query),
    ).slice(0, 10);
  }, [searchQuery]);

  function isActiveRoute(href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function isSolutionsActive(): boolean {
    return (
      pathname.startsWith("/industries") ||
      pathname.startsWith("/portfolio") ||
      pathname.startsWith("/clients")
    );
  }

  function toggleMobileSubmenu(label: string) {
    setExpandedMobileItem((prev) => (prev === label ? null : label));
  }

  function closeMobileMenu() {
    setMobileOpen(false);
    setExpandedMobileItem(null);
  }

  function closeSearch() {
    setSearchOpen(false);
    setSearchQuery("");
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md transition-all duration-200 ${
        isScrolled
          ? "border-slate-200/90 shadow-[0_6px_24px_-10px_rgba(11,35,66,0.12)]"
          : "border-transparent"
      }`}
    >
      <div className="site-container relative">
        <div className="flex h-[74px] items-center justify-between gap-4 sm:h-[82px]">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            aria-label={`${SITE_INFO.name} home`}
            className="flex shrink-0 items-center transition-opacity hover:opacity-90"
          >
            <Image
              src={SITE_INFO.logoPath}
              alt={SITE_INFO.name}
              width={290}
              height={68}
              preload
              className="h-11 w-auto object-contain sm:h-[52px]"
            />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center lg:flex"
          >
            <ul className="flex items-center gap-6 xl:gap-8">
              {/* Home */}
              <li>
                <Link
                  href="/"
                  aria-current={isActiveRoute("/") ? "page" : undefined}
                  className={`relative inline-flex items-center py-2 text-[14.5px] transition-colors ${
                    isActiveRoute("/")
                      ? "font-semibold text-[#181f29]"
                      : "font-medium text-[#374151] hover:text-[#0b539b]"
                  }`}
                >
                  Home
                  {isActiveRoute("/") ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2.5px] rounded-full bg-[#f27b1d]"
                    />
                  ) : null}
                </Link>
              </li>

              {/* Products Mega Menu */}
              <li className="group static py-2">
                <Link
                  href="/products"
                  aria-current={isActiveRoute("/products") ? "page" : undefined}
                  className={`relative inline-flex items-center gap-1 text-[14.5px] transition-colors ${
                    isActiveRoute("/products")
                      ? "font-semibold text-[#181f29]"
                      : "font-medium text-[#374151] hover:text-[#0b539b]"
                  }`}
                >
                  Products
                  <ChevronDownIcon className="h-3.5 w-3.5 text-[#5b6676] transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                  {isActiveRoute("/products") ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-2.5 left-0 h-[2.5px] rounded-full bg-[#f27b1d]"
                    />
                  ) : null}
                </Link>

                <div className="invisible absolute right-4 left-4 top-full z-50 translate-y-1 pt-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:right-6 sm:left-6 lg:right-8 lg:left-8">
                  <div className="max-h-[75vh] overflow-y-auto rounded-2xl border border-[#e5ecf4] bg-white shadow-[0_22px_52px_-16px_rgba(11,35,66,0.2)]">
                    <div className="grid grid-cols-3 divide-x divide-slate-200/80 p-6">
                      {PRODUCT_MEGA_MENU.map((column) => (
                        <div
                          key={column.heading}
                          className="px-6 first:pl-0 last:pr-0"
                        >
                          <p className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold tracking-[0.08em] text-[#0b539b] uppercase">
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
                                        ? "bg-[#fff4ea] font-semibold text-[#f27b1d]"
                                        : "text-[#374151] hover:bg-[#edf5fd] hover:text-[#0b539b]"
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

                    <div className="flex items-center justify-between border-t border-slate-100 bg-[#f4f8fd] px-6 py-3.5">
                      <span className="text-xs font-medium text-[#526071]">
                        Security Hardware &amp; Business Software Solutions
                      </span>
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0b539b] transition-colors hover:text-[#f27b1d]"
                      >
                        Browse All Products
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>

              {/* Services Dropdown */}
              <li className="group relative py-2">
                <Link
                  href="/services"
                  aria-current={isActiveRoute("/services") ? "page" : undefined}
                  className={`relative inline-flex items-center gap-1 text-[14.5px] transition-colors ${
                    isActiveRoute("/services")
                      ? "font-semibold text-[#181f29]"
                      : "font-medium text-[#374151] hover:text-[#0b539b]"
                  }`}
                >
                  Services
                  <ChevronDownIcon className="h-3.5 w-3.5 text-[#5b6676] transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                  {isActiveRoute("/services") ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-2.5 left-0 h-[2.5px] rounded-full bg-[#f27b1d]"
                    />
                  ) : null}
                </Link>

                <div className="invisible absolute left-0 top-full z-50 w-[260px] translate-y-1 pt-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <ul className="overflow-hidden rounded-xl border border-[#e5ecf4] bg-white p-1.5 shadow-[0_18px_42px_-14px_rgba(11,35,66,0.18)]">
                    {SERVICES_LINKS.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            className={`block rounded-lg px-3.5 py-2 text-[13px] transition-colors ${
                              childActive
                                ? "bg-[#fff4ea] font-semibold text-[#f27b1d]"
                                : "text-[#374151] hover:bg-[#edf5fd] hover:text-[#0b539b]"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>

              {/* Solutions */}
              <li>
                <Link
                  href="/industries"
                  aria-current={isSolutionsActive() ? "page" : undefined}
                  className={`relative inline-flex items-center py-2 text-[14.5px] transition-colors ${
                    isSolutionsActive()
                      ? "font-semibold text-[#181f29]"
                      : "font-medium text-[#374151] hover:text-[#0b539b]"
                  }`}
                >
                  Solutions
                  {isSolutionsActive() ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2.5px] rounded-full bg-[#f27b1d]"
                    />
                  ) : null}
                </Link>
              </li>

              {/* About */}
              <li>
                <Link
                  href="/about-us"
                  aria-current={isActiveRoute("/about-us") ? "page" : undefined}
                  className={`relative inline-flex items-center py-2 text-[14.5px] transition-colors ${
                    isActiveRoute("/about-us")
                      ? "font-semibold text-[#181f29]"
                      : "font-medium text-[#374151] hover:text-[#0b539b]"
                  }`}
                >
                  About
                  {isActiveRoute("/about-us") ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2.5px] rounded-full bg-[#f27b1d]"
                    />
                  ) : null}
                </Link>
              </li>

              {/* Contact */}
              <li>
                <Link
                  href="/contact"
                  aria-current={isActiveRoute("/contact") ? "page" : undefined}
                  className={`relative inline-flex items-center py-2 text-[14.5px] transition-colors ${
                    isActiveRoute("/contact")
                      ? "font-semibold text-[#181f29]"
                      : "font-medium text-[#374151] hover:text-[#0b539b]"
                  }`}
                >
                  Contact
                  {isActiveRoute("/contact") ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2.5px] rounded-full bg-[#f27b1d]"
                    />
                  ) : null}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Right: Search Icon + Get a Quote Pill + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products and services"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1f2937] transition-colors hover:bg-[#edf5fd] hover:text-[#0b539b]"
            >
              <FiSearch className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>

            <Link
              href="/contact"
              className="hidden shrink-0 items-center justify-center rounded-full bg-[#0b539b] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(11,83,155,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#08417b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b539b] sm:inline-flex"
            >
              Get a Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-[#f2f7fd] px-3 py-2 text-xs font-semibold text-[#181f29] transition-colors hover:bg-slate-200/70 lg:hidden"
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

        {/* Mobile Drawer */}
        {mobileOpen ? (
          <div className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-slate-200 pb-5 pt-3 lg:hidden">
            <ul className="space-y-1">
              <li>
                <Link
                  href="/"
                  onClick={closeMobileMenu}
                  className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    isActiveRoute("/")
                      ? "bg-[#fff4ea] font-semibold text-[#f27b1d]"
                      : "text-[#181f29] hover:bg-[#f2f7fd]"
                  }`}
                >
                  Home
                </Link>
              </li>

              {/* Products Mobile */}
              <li className="rounded-lg bg-[#f2f7fd]/70">
                <div className="flex items-center justify-between px-3.5">
                  <Link
                    href="/products"
                    onClick={closeMobileMenu}
                    className={`flex-1 py-2.5 text-sm font-medium ${
                      isActiveRoute("/products")
                        ? "font-semibold text-[#f27b1d]"
                        : "text-[#181f29]"
                    }`}
                  >
                    Products
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleMobileSubmenu("Products")}
                    aria-expanded={expandedMobileItem === "Products"}
                    aria-label="Toggle Products submenu"
                    className="cursor-pointer rounded-md p-2 text-[#526071]"
                  >
                    <ChevronDownIcon
                      className={`h-4 w-4 transition-transform duration-200 ${
                        expandedMobileItem === "Products" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {expandedMobileItem === "Products" ? (
                  <div className="space-y-3 border-t border-slate-200/80 px-3.5 py-3">
                    {PRODUCT_MEGA_MENU.map((column) => (
                      <div key={column.heading}>
                        <p className="mb-1 px-2 text-[11px] font-bold tracking-wider text-[#0b539b] uppercase">
                          {column.heading}
                        </p>
                        <ul className="space-y-0.5">
                          {column.items.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                onClick={closeMobileMenu}
                                className="block rounded-md px-2 py-1.5 text-xs text-[#374151] hover:bg-white hover:text-[#0b539b]"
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

              {/* Services Mobile */}
              <li className="rounded-lg bg-[#f2f7fd]/70">
                <div className="flex items-center justify-between px-3.5">
                  <Link
                    href="/services"
                    onClick={closeMobileMenu}
                    className={`flex-1 py-2.5 text-sm font-medium ${
                      isActiveRoute("/services")
                        ? "font-semibold text-[#f27b1d]"
                        : "text-[#181f29]"
                    }`}
                  >
                    Services
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleMobileSubmenu("Services")}
                    aria-expanded={expandedMobileItem === "Services"}
                    aria-label="Toggle Services submenu"
                    className="cursor-pointer rounded-md p-2 text-[#526071]"
                  >
                    <ChevronDownIcon
                      className={`h-4 w-4 transition-transform duration-200 ${
                        expandedMobileItem === "Services" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {expandedMobileItem === "Services" ? (
                  <ul className="space-y-0.5 border-t border-slate-200/80 px-3.5 py-2">
                    {SERVICES_LINKS.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          onClick={closeMobileMenu}
                          className="block rounded-md px-2 py-1.5 text-xs text-[#374151] hover:bg-white hover:text-[#0b539b]"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>

              <li>
                <Link
                  href="/industries"
                  onClick={closeMobileMenu}
                  className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    isSolutionsActive()
                      ? "bg-[#fff4ea] font-semibold text-[#f27b1d]"
                      : "text-[#181f29] hover:bg-[#f2f7fd]"
                  }`}
                >
                  Solutions
                </Link>
              </li>

              <li>
                <Link
                  href="/about-us"
                  onClick={closeMobileMenu}
                  className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    isActiveRoute("/about-us")
                      ? "bg-[#fff4ea] font-semibold text-[#f27b1d]"
                      : "text-[#181f29] hover:bg-[#f2f7fd]"
                  }`}
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  onClick={closeMobileMenu}
                  className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    isActiveRoute("/contact")
                      ? "bg-[#fff4ea] font-semibold text-[#f27b1d]"
                      : "text-[#181f29] hover:bg-[#f2f7fd]"
                  }`}
                >
                  Contact
                </Link>
              </li>
            </ul>

            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="mt-4 flex w-full items-center justify-center rounded-full bg-[#0b539b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#08417b]"
            >
              Get a Quote
            </Link>
          </div>
        ) : null}
      </div>

      {/* Quick Search Overlay */}
      {searchOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search products and services"
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#0a2540]/40 px-4 pt-20 backdrop-blur-xs"
          onClick={closeSearch}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#e5ecf4] bg-white shadow-[0_28px_64px_-20px_rgba(10,37,64,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-3.5">
              <FiSearch
                className="h-5 w-5 shrink-0 text-[#0b539b]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search CCTV cameras, DVR, biometric, software, services..."
                className="w-full bg-transparent text-[15px] text-[#181f29] placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#181f29]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filteredSearchItems.length > 0 ? (
                <ul>
                  {filteredSearchItems.map((item) => (
                    <li key={`${item.category}-${item.href}-${item.label}`}>
                      <Link
                        href={item.href}
                        onClick={closeSearch}
                        className="flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#edf5fd]"
                      >
                        <span className="text-sm font-medium text-[#181f29]">
                          {item.label}
                        </span>
                        <span className="rounded-full bg-[#f2f7fd] px-2.5 py-0.5 text-[11px] font-medium text-[#0b539b]">
                          {item.category}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-8 text-center text-sm text-[#526071]">
                  No matching products or services found for &ldquo;{searchQuery}&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
