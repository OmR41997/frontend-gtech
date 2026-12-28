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
        className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded bg-accent px-3 py-1 text-[11px] font-semibold tracking-wide text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Bulk SMS Demo
        <ChevronDownIcon
          className={`h-3 w-3 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-[60] mt-2 w-48 overflow-hidden rounded-lg border border-border bg-white p-1.5 text-left shadow-[0_14px_34px_-10px_rgba(27,36,46,0.2)]"
        >
          {BULK_SMS_DEMOS.map((item) => (
            <a
              key={item.label}
              role="menuitem"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-md px-3 py-2 text-xs font-semibold text-text transition-colors hover:bg-primary-tint hover:text-primary"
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
