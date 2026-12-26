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
  GalleryIcon,
} from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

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

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, total]);

  return (
    <section id="portfolio" className="bg-white py-20 lg:py-24">
      <div className="site-container">
        <ScrollReveal variant="up">
          <SectionHeading
            prefix="Our"
            highlight="Portfolio"
            description="We believe in offering services for building relationships rather than for making money. Clients can see crystal-clear teamwork and proceedings right after the project starts!"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <ScrollReveal key={item.id} variant="up" delay={(index % 4) * 60}>
              <button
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

                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-brand-navy/92 via-brand-blue/80 to-brand-blue/65 opacity-0 backdrop-blur-[1px] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-orange text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <GalleryIcon className="h-5 w-5" />
                  </span>
                  <span className="mt-2.5 px-3 text-center text-sm font-bold text-white">
                    {item.title}
                  </span>
                </div>
              </div>
            </button>
          </ScrollReveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/portfolio"
            className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-navy px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange sm:text-[13px]"
          >
            View More Projects
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* Clean Single-Image Gallery Lightbox (no extra white frame/page behind image) */}
      {activeItem && selectedIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close preview"
            className="fixed right-4 top-4 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-brand-orange hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:top-6"
          >
            <CloseIcon className="h-5 w-5" />
          </button>

          {/* Left Navigation Button (desktop floating edge) */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedIndex((selectedIndex - 1 + total) % total);
            }}
            aria-label="Previous image"
            className="fixed left-6 top-1/2 z-50 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:border-brand-orange hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>

          {/* Single floating image with zero white background wrapper */}
          <figure
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[86vh] w-full max-w-[94vw] flex-col items-center sm:w-auto sm:max-w-[82vw]"
          >
            <Image
              key={activeItem.id}
              src={activeItem.fullImage}
              alt={activeItem.title}
              width={1280}
              height={960}
              className="h-auto max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-2xl sm:max-h-[78vh]"
            />
            <figcaption className="mt-4 inline-flex max-w-full flex-wrap items-center justify-center gap-2.5 rounded-full border border-white/15 bg-black/55 px-4 py-1.5 text-center text-xs font-medium text-white backdrop-blur-md sm:gap-3 sm:px-5 sm:text-sm">
              <span className="font-bold">{activeItem.title}</span>
              <span className="text-white/40" aria-hidden="true">
                •
              </span>
              <span className="text-white/85">
                {selectedIndex + 1} / {total}
              </span>
            </figcaption>

            {/* Mobile-only Prev/Next buttons below image so they never cover artwork */}
            <div className="mt-4 flex items-center gap-3 sm:hidden">
              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex - 1 + total) % total)}
                aria-label="Previous image"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md active:bg-brand-orange"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % total)}
                aria-label="Next image"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md active:bg-brand-orange"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>
          </figure>

          {/* Right Navigation Button (desktop floating edge) */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % total);
            }}
            aria-label="Next image"
            className="fixed right-6 top-1/2 z-50 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:border-brand-orange hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
