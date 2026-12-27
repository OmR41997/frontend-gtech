"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { createPortal } from "react-dom";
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
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const total = PORTFOLIO_ITEMS.length;
  const isOpen = selectedIndex !== null;
  const activeItem =
    selectedIndex !== null ? PORTFOLIO_ITEMS[selectedIndex] : null;

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  const handleTouchStart = useCallback((event: TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchEnd = useCallback(
    (event: TouchEvent<HTMLDivElement>) => {
      if (!touchStartRef.current) return;
      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - touchStartRef.current.x;
      const deltaY = touch.clientY - touchStartRef.current.y;
      touchStartRef.current = null;

      if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
        if (deltaX < 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    },
    [handleNext, handlePrev],
  );

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleClose();
      } else if (event.key === "ArrowLeft") {
        handlePrev();
      } else if (event.key === "ArrowRight") {
        handleNext();
      }
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose, handlePrev, handleNext]);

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

      {/* Viewport-locked Gallery Lightbox (portaled to document.body so ancestor transforms never trap it) */}
      {activeItem && selectedIndex !== null
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeItem.title} preview`}
              onClick={handleClose}
              className="fixed inset-0 z-[100] flex h-dvh w-screen flex-col overscroll-contain bg-[radial-gradient(circle_at_center,rgba(22,114,181,0.18),rgba(4,16,23,0.96)_70%)] backdrop-blur-md"
            >
              {/* Always-visible top bar with title, counter, and close button */}
              <div
                onClick={(event) => event.stopPropagation()}
                className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-footer-darker/55 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-md sm:px-6 sm:pb-4 sm:pt-4"
              >
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white/95 tabular-nums sm:px-3 sm:text-xs">
                    {selectedIndex + 1} / {total}
                  </span>
                  <h3 className="truncate text-sm font-bold text-white sm:text-base">
                    {activeItem.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close preview"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/15 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-brand-orange hover:bg-brand-orange active:scale-95 active:border-brand-orange active:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-11 sm:w-11"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              {/* Center image stage — fits cleanly inside remaining dynamic viewport height */}
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-3 py-4 sm:px-20 sm:py-6"
              >
                {/* Left Navigation Button (desktop floating edge) */}
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-5 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:border-brand-orange hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex"
                >
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>

                <figure className="flex h-full w-full min-h-0 min-w-0 items-center justify-center">
                  <Image
                    key={activeItem.id}
                    src={activeItem.fullImage}
                    alt={activeItem.title}
                    width={1600}
                    height={2200}
                    sizes="(max-width: 640px) 94vw, 80vw"
                    priority
                    onClick={(event) => event.stopPropagation()}
                    className="h-auto max-h-full w-auto max-w-full rounded-xl bg-white/5 object-contain shadow-[0_24px_70px_rgba(0,0,0,0.65)] ring-1 ring-white/15 sm:rounded-2xl"
                  />
                </figure>

                {/* Right Navigation Button (desktop floating edge) */}
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-5 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:border-brand-orange hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex"
                >
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </div>

              {/* Bottom dock: Prev / indicator dots / Next on mobile; sleek dot pill on desktop */}
              <div
                onClick={(event) => event.stopPropagation()}
                className="flex shrink-0 items-center justify-center border-t border-white/10 bg-footer-darker/55 px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:border-t-0 sm:bg-transparent sm:pt-0 sm:pb-6 sm:backdrop-blur-none"
              >
                <div className="flex w-full max-w-sm items-center justify-between gap-3 sm:w-auto sm:justify-center sm:rounded-full sm:border sm:border-white/15 sm:bg-footer-darker/65 sm:px-5 sm:py-2.5 sm:shadow-lg sm:backdrop-blur-md">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/12 text-white shadow-md backdrop-blur-md transition-all active:scale-95 active:border-brand-orange active:bg-brand-orange sm:hidden"
                  >
                    <ChevronLeftIcon className="h-5 w-5" />
                  </button>

                  <div
                    role="tablist"
                    aria-label="Select portfolio image"
                    className="flex items-center justify-center gap-1.5"
                  >
                    {PORTFOLIO_ITEMS.map((item, idx) => {
                      const isActive = idx === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`View ${item.title} (${idx + 1} of ${total})`}
                          onClick={() => setSelectedIndex(idx)}
                          className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                            isActive
                              ? "w-6 bg-brand-orange shadow-[0_0_10px_rgba(243,100,56,0.6)]"
                              : "w-2 bg-white/30 hover:bg-white/60"
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/12 text-white shadow-md backdrop-blur-md transition-all active:scale-95 active:border-brand-orange active:bg-brand-orange sm:hidden"
                  >
                    <ChevronRightIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
