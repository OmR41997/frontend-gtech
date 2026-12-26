"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_ITEMS } from "@/constants/home";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandImageIcon,
} from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function PortfolioSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const total = PORTFOLIO_ITEMS.length;
  const activeItem =
    selectedIndex !== null ? PORTFOLIO_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + total) % total,
        );
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % total));
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, total]);

  return (
    <section id="portfolio" className="bg-white py-20 lg:py-24">
      <div className="site-container">
        <SectionHeading
          prefix="Our"
          highlight="Portfolio"
          description="We believe in building lasting client relationships through transparent teamwork, clean execution, and measurable digital outcomes."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View full preview of ${item.title}`}
              className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-navy/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              {/* Subtle browser chrome bar */}
              <div
                aria-hidden="true"
                className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2"
              >
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="h-2 w-2 rounded-full bg-slate-300" />
              </div>

              <div className="relative aspect-[285/195] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  width={285}
                  height={195}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-brand-navy/92 via-brand-blue/80 to-brand-blue/65 opacity-0 backdrop-blur-[1px] transition-opacity duration-250 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-orange text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <ExpandImageIcon className="h-5 w-5" />
                  </span>
                  <span className="mt-2.5 px-3 text-center text-sm font-bold text-white">
                    {item.title}
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-white/80">
                    Click to preview
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange sm:text-[13px]"
          >
            View More Projects
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-2xl border border-white/15 bg-white p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-orange">
                  Portfolio Preview
                </p>
                <h3 className="text-lg font-extrabold text-brand-navy">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close preview"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-brand-orange hover:text-white"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-slate-100">
              <Image
                src={activeItem.fullImage}
                alt={activeItem.title}
                width={1280}
                height={960}
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between px-1 text-xs font-semibold text-slate-600">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + total) % total)
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 px-4 py-1.5 text-brand-navy transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white"
              >
                <ChevronLeftIcon className="h-3.5 w-3.5" />
                Previous
              </button>
              <span>
                {selectedIndex + 1} / {total}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % total)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 px-4 py-1.5 text-brand-navy transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white"
              >
                Next
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
