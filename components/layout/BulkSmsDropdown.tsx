"use client";

import { useState, useRef, useEffect } from "react";
import { BULK_SMS_DEMOS } from "@/constants/site";
import {
  ChevronDownIcon,
  ExternalLinkIcon,
} from "@/components/shared/Icons";

export function BulkSmsDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex min-h-[30px] cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-brand-orange px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide leading-none text-white shadow-sm transition-all hover:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Bulk SMS Demo
        <ChevronDownIcon
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute left-1/2 z-50 mt-1.5 w-48 -translate-x-1/2 overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 text-left shadow-xl sm:left-auto sm:right-0 sm:translate-x-0"
        >
          {BULK_SMS_DEMOS.map((item) => (
            <a
              key={item.label}
              role="menuitem"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-brand-orange hover:text-white"
            >
              <span>{item.label}</span>
              <ExternalLinkIcon className="h-3.5 w-3.5 opacity-60" />
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
