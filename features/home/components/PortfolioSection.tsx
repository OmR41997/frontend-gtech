"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_ITEMS } from "@/constants/home";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  DoubleAngleRightIcon,
  ExpandImageIcon,
} from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function PortfolioSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const total = PORTFOLIO_ITEMS.length;
  const activeItem = selectedIndex !== null ? PORTFOLIO_ITEMS[selectedIndex] : null;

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
    <section id="portfolio" className="bg-white py-16 lg:py-20">
      <div className="site-container">
        <SectionHeading
          prefix="Our"
          highlight="Portfolio"
          description="We believe in offering services for building relationships rather than just making money. Clients see transparent teamwork and progress right from project kickoff!"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View full preview of ${item.title}`}
              className="group relative block w-full cursor-pointer overflow-hidden border border-neutral-200 bg-neutral-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <div className="aspect-[285/195] w-full overflow-hidden">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  width={285}
                  height={195}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-blue/85 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange text-white shadow">
                  <ExpandImageIcon className="h-4 w-4" />
                </span>
                <span className="mt-2 px-2 text-center text-sm font-semibold text-white">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 bg-brand-blue px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          >
            View More
            <DoubleAngleRightIcon className="h-3.5 w-3.5" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded bg-white p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <h3 className="text-base font-bold text-neutral-900">
                {activeItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close preview"
                className="cursor-pointer rounded p-1 text-neutral-700 hover:bg-neutral-100 hover:text-brand-orange"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-neutral-100">
              <Image
                src={activeItem.fullImage}
                alt={activeItem.title}
                width={1280}
                height={960}
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="mt-3 flex items-center justify-between px-1 text-xs text-neutral-600">
              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex - 1 + total) % total)}
                className="inline-flex cursor-pointer items-center gap-1 rounded border border-neutral-300 px-3 py-1.5 font-medium text-neutral-800 hover:border-brand-blue hover:text-brand-blue"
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
                className="inline-flex cursor-pointer items-center gap-1 rounded border border-neutral-300 px-3 py-1.5 font-medium text-neutral-800 hover:border-brand-blue hover:text-brand-blue"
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
