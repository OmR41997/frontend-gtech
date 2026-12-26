"use client";

import { useState, useRef, useEffect } from "react";
import { BULK_SMS_DEMOS } from "@/constants/site";
import { ChevronDownIcon } from "@/components/shared/Icons";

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
        className="inline-flex min-h-[30px] cursor-pointer items-center gap-1 whitespace-nowrap bg-brand-orange px-3.5 py-1.5 text-xs font-semibold leading-none text-white transition-colors hover:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Bulk SMS Demo
        <ChevronDownIcon className="h-3.5 w-3.5" />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 w-44 border border-neutral-200 bg-white py-1 text-left shadow-lg"
        >
          {BULK_SMS_DEMOS.map((item) => (
            <a
              key={item.label}
              role="menuitem"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-xs font-medium text-neutral-800 transition-colors hover:bg-brand-orange hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
