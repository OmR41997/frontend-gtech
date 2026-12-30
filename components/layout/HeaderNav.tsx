"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsSend } from "react-icons/bs";
import { PRODUCT_MEGA_MENU, SITE_INFO } from "@/constants/site";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/shared/Icons";

const IT_SOLUTIONS_LINKS = [
  { label: "All Services", href: "/services" },
  { label: "Software Development", href: "/services/software-development" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-development" },
  { label: "Internet Service Provider", href: "/services/internet-service" },
  { label: "Bulk SMS Provider & Reseller", href: "/services/bulk-sms" },
  { label: "Domain & Hosting", href: "/services/domain-hosting" },
  { label: "SEO Services", href: "/services/seo" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Clientele", href: "/clients" },
];

export function HeaderNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(
    null,
  );
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 12);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function isActiveRoute(href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function isItSolutionsActive(): boolean {
    return (
      pathname.startsWith("/services") ||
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

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/98 backdrop-blur-md transition-shadow duration-200 ${
        isScrolled ? "shadow-[0_6px_24px_-8px_rgba(15,35,60,0.14)]" : ""
      }`}
    >
      <div className="site-container relative">
        <div className="flex h-[74px] items-center justify-between gap-6 sm:h-[82px]">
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

          {/* Desktop Navigation — matching mockup clean horizontal layout */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex xl:gap-9"
          >
            <ul className="flex items-center gap-7 xl:gap-8">
              {/* Home */}
              <li>
                <Link
                  href="/"
                  aria-current={isActiveRoute("/") ? "page" : undefined}
                  className={`relative inline-flex items-center py-2 text-[15px] font-medium transition-colors ${
                    isActiveRoute("/")
                      ? "font-semibold text-[#0f1f33]"
                      : "text-[#3a4a5e] hover:text-[#0d5ca6]"
                  }`}
                >
                  Home
                  {isActiveRoute("/") ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2.5px] rounded-full bg-[#f26513]"
                    />
                  ) : null}
                </Link>
              </li>

              {/* Products Mega Menu */}
              <li className="group static py-2">
                <Link
                  href="/products"
                  aria-current={isActiveRoute("/products") ? "page" : undefined}
                  className={`relative inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors ${
                    isActiveRoute("/products")
                      ? "font-semibold text-[#0f1f33]"
                      : "text-[#3a4a5e] hover:text-[#0d5ca6]"
                  }`}
                >
                  Products
                  <ChevronDownIcon className="h-3.5 w-3.5 text-[#5b697a] transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                  {isActiveRoute("/products") ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-2 left-0 h-[2.5px] rounded-full bg-[#f26513]"
                    />
                  ) : null}
                </Link>

                <div className="invisible absolute right-4 left-4 top-full z-50 translate-y-1 pt-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:right-6 sm:left-6 lg:right-8 lg:left-8">
                  <div className="max-h-[75vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-[0_22px_52px_-16px_rgba(15,35,60,0.22)]">
                    <div className="grid grid-cols-3 divide-x divide-slate-200/80 p-6">
                      {PRODUCT_MEGA_MENU.map((column) => (
                        <div
                          key={column.heading}
                          className="px-6 first:pl-0 last:pr-0"
                        >
                          <p className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold tracking-[0.08em] text-[#0d5ca6] uppercase">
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
                                        ? "bg-[#fff3eb] font-semibold text-[#f26513]"
                                        : "text-[#3a4a5e] hover:bg-[#eef3f8] hover:text-[#0d5ca6]"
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

                    <div className="flex items-center justify-between border-t border-slate-100 bg-[#f4f7fb] px-6 py-3.5">
                      <span className="text-xs font-medium text-[#526277]">
                        Security Hardware &amp; Business Software Solutions
                      </span>
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0d5ca6] transition-colors hover:text-[#f26513]"
                      >
                        Browse All Products
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>

              {/* IT Solutions Dropdown */}
              <li className="group relative py-2">
                <Link
                  href="/services"
                  aria-current={isItSolutionsActive() ? "page" : undefined}
                  className={`relative inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors ${
                    isItSolutionsActive()
                      ? "font-semibold text-[#0f1f33]"
                      : "text-[#3a4a5e] hover:text-[#0d5ca6]"
                  }`}
                >
                  IT Solutions
                  <ChevronDownIcon className="h-3.5 w-3.5 text-[#5b697a] transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                  {isItSolutionsActive() ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-2 left-0 h-[2.5px] rounded-full bg-[#f26513]"
                    />
                  ) : null}
                </Link>

                <div className="invisible absolute left-0 top-full z-50 w-[264px] translate-y-1 pt-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <ul className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_18px_42px_-14px_rgba(15,35,60,0.2)]">
                    {IT_SOLUTIONS_LINKS.map((child) => {
                      const childActive = pathname === child.href;
                      return (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            className={`block rounded-lg px-3.5 py-2 text-[13px] transition-colors ${
                              childActive
                                ? "bg-[#fff3eb] font-semibold text-[#f26513]"
                                : "text-[#3a4a5e] hover:bg-[#eef3f8] hover:text-[#0d5ca6]"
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

              {/* About */}
              <li>
                <Link
                  href="/about-us"
                  aria-current={isActiveRoute("/about-us") ? "page" : undefined}
                  className={`relative inline-flex items-center py-2 text-[15px] font-medium transition-colors ${
                    isActiveRoute("/about-us")
                      ? "font-semibold text-[#0f1f33]"
                      : "text-[#3a4a5e] hover:text-[#0d5ca6]"
                  }`}
                >
                  About
                  {isActiveRoute("/about-us") ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2.5px] rounded-full bg-[#f26513]"
                    />
                  ) : null}
                </Link>
              </li>

              {/* Contact */}
              <li>
                <Link
                  href="/contact"
                  aria-current={isActiveRoute("/contact") ? "page" : undefined}
                  className={`relative inline-flex items-center py-2 text-[15px] font-medium transition-colors ${
                    isActiveRoute("/contact")
                      ? "font-semibold text-[#0f1f33]"
                      : "text-[#3a4a5e] hover:text-[#0d5ca6]"
                  }`}
                >
                  Contact
                  {isActiveRoute("/contact") ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2.5px] rounded-full bg-[#f26513]"
                    />
                  ) : null}
                </Link>
              </li>
            </ul>

            {/* Far Right CTA Pill Button */}
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0d5ca6] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(13,92,166,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0a4b88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d5ca6]"
            >
              <BsSend className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Get a Quote</span>
            </Link>
          </nav>

          {/* Mobile / Tablet Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-[#f4f7fb] px-3 py-2 text-xs font-semibold text-[#0f1f33] transition-colors hover:bg-slate-200/70 lg:hidden"
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            {mobileOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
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
                      ? "bg-[#fff3eb] font-semibold text-[#f26513]"
                      : "text-[#162436] hover:bg-[#f4f7fb]"
                  }`}
                >
                  Home
                </Link>
              </li>

              {/* Products Mobile */}
              <li className="rounded-lg bg-[#f4f7fb]/60">
                <div className="flex items-center justify-between px-3.5">
                  <Link
                    href="/products"
                    onClick={closeMobileMenu}
                    className={`flex-1 py-2.5 text-sm font-medium ${
                      isActiveRoute("/products")
                        ? "font-semibold text-[#f26513]"
                        : "text-[#162436]"
                    }`}
                  >
                    Products
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleMobileSubmenu("Products")}
                    aria-expanded={expandedMobileItem === "Products"}
                    aria-label="Toggle Products submenu"
                    className="cursor-pointer rounded-md p-2 text-[#526277]"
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
                        <p className="mb-1 px-2 text-[11px] font-bold tracking-wider text-[#0d5ca6] uppercase">
                          {column.heading}
                        </p>
                        <ul className="space-y-0.5">
                          {column.items.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                onClick={closeMobileMenu}
                                className="block rounded-md px-2 py-1.5 text-xs text-[#3a4a5e] hover:bg-white hover:text-[#0d5ca6]"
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

              {/* IT Solutions Mobile */}
              <li className="rounded-lg bg-[#f4f7fb]/60">
                <div className="flex items-center justify-between px-3.5">
                  <Link
                    href="/services"
                    onClick={closeMobileMenu}
                    className={`flex-1 py-2.5 text-sm font-medium ${
                      isItSolutionsActive()
                        ? "font-semibold text-[#f26513]"
                        : "text-[#162436]"
                    }`}
                  >
                    IT Solutions
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleMobileSubmenu("IT Solutions")}
                    aria-expanded={expandedMobileItem === "IT Solutions"}
                    aria-label="Toggle IT Solutions submenu"
                    className="cursor-pointer rounded-md p-2 text-[#526277]"
                  >
                    <ChevronDownIcon
                      className={`h-4 w-4 transition-transform duration-200 ${
                        expandedMobileItem === "IT Solutions"
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>
                </div>

                {expandedMobileItem === "IT Solutions" ? (
                  <ul className="space-y-0.5 border-t border-slate-200/80 px-3.5 py-2">
                    {IT_SOLUTIONS_LINKS.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          onClick={closeMobileMenu}
                          className="block rounded-md px-2 py-1.5 text-xs text-[#3a4a5e] hover:bg-white hover:text-[#0d5ca6]"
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
                  href="/about-us"
                  onClick={closeMobileMenu}
                  className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    isActiveRoute("/about-us")
                      ? "bg-[#fff3eb] font-semibold text-[#f26513]"
                      : "text-[#162436] hover:bg-[#f4f7fb]"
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
                      ? "bg-[#fff3eb] font-semibold text-[#f26513]"
                      : "text-[#162436] hover:bg-[#f4f7fb]"
                  }`}
                >
                  Contact
                </Link>
              </li>
            </ul>

            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#0d5ca6] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0a4b88]"
            >
              <BsSend className="h-3.5 w-3.5" aria-hidden="true" />
              Get a Quote
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
