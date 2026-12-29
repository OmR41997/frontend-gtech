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

interface PortfolioSectionProps {
  variant?: "tinted" | "light" | "dark";
  showHeading?: boolean;
}

const PORTFOLIO_SECTORS: Record<string, string> = {
  appallon: "Construction & Engineering",
  fxteam: "Creative Studio",
  jctezpur: "IT Hardware & Services",
  narmada: "Agri & Phosphate",
  goodluck: "Industrial Manufacturing",
  "bpr-college": "Education",
  educare: "Academy & Tutoring",
  "gtech-solution": "IT Solutions",
};

export function PortfolioSection({
  variant = "tinted",
  showHeading = true,
}: PortfolioSectionProps) {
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
        if (deltaX < 0) handleNext();
        else handlePrev();
      }
    },
    [handleNext, handlePrev],
  );

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") handleClose();
      else if (event.key === "ArrowLeft") handlePrev();
      else if (event.key === "ArrowRight") handleNext();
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

  const sectionBg =
    variant === "dark"
      ? "bg-secondary text-white"
      : variant === "light"
        ? "bg-white text-text"
        : "bg-surface text-text";

  return (
    <section id="portfolio" className={`${sectionBg} py-10 sm:py-12 lg:py-16`}>
      <div className="site-container">
        {showHeading ? (
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
            <SectionHeading
              eyebrow="Portfolio"
              title="Selected Client Work"
              description="Websites and digital portals delivered for industrial suppliers, institutions, and growing businesses."
              light={variant === "dark"}
              className="mb-0"
            />

            <Link
              href="/portfolio"
              className={`inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold transition-colors ${
                variant === "dark"
                  ? "text-white hover:text-accent"
                  : "text-primary hover:text-primary-hover"
              }`}
            >
              View Full Portfolio
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <ScrollReveal key={item.id} variant="up" delay={(index % 4) * 50}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View full preview of ${item.title}`}
                className="card-clean card-clean-hover group flex h-full w-full cursor-pointer flex-col overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {/* Minimal neutral browser frame to unify varied client screenshots */}
                <div className="flex items-center justify-between border-b border-border bg-surface/90 px-3 py-2">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-slate-300" />
                    <span className="h-2 w-2 rounded-full bg-slate-300/80" />
                    <span className="h-2 w-2 rounded-full bg-slate-300/60" />
                  </div>
                  <span className="truncate pl-2 text-[10px] font-medium text-text-muted/80">
                    {PORTFOLIO_SECTORS[item.id] ?? "Website"}
                  </span>
                </div>

                <div className="relative aspect-[285/195] w-full overflow-hidden border-b border-border bg-white">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    width={285}
                    height={195}
                    className="h-full w-full object-cover object-top saturate-[0.6] brightness-[0.98] transition-all duration-300 group-hover:scale-[1.03] group-hover:saturate-100 group-hover:brightness-100"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-primary/[0.06] transition-opacity duration-300 group-hover:opacity-0"
                  />

                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-secondary/72 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-white shadow">
                      <GalleryIcon className="h-5 w-5" />
                    </span>
                    <span className="mt-2 text-xs font-semibold text-white">
                      Preview Website
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-secondary transition-colors group-hover:text-primary">
                      {item.title}
                    </p>
                  </div>
                  <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Viewport-locked Gallery Lightbox */}
      {activeItem && selectedIndex !== null
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeItem.title} preview`}
              onClick={handleClose}
              className="fixed inset-0 z-[100] flex h-dvh w-screen flex-col overscroll-contain bg-[#131a22]/96 backdrop-blur-md"
            >
              <div
                onClick={(event) => event.stopPropagation()}
                className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-secondary px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pb-4 sm:pt-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="shrink-0 rounded bg-white/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-white">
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
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition-colors hover:border-accent hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-3 py-4 sm:px-20 sm:py-6"
              >
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition-colors hover:bg-primary sm:flex"
                >
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>

                <figure className="flex h-full min-h-0 w-full min-w-0 items-center justify-center">
                  <Image
                    key={activeItem.id}
                    src={activeItem.fullImage}
                    alt={activeItem.title}
                    width={1600}
                    height={2200}
                    sizes="(max-width: 640px) 94vw, 80vw"
                    priority
                    onClick={(event) => event.stopPropagation()}
                    className="h-auto max-h-full w-auto max-w-full rounded-lg bg-white/5 object-contain shadow-2xl ring-1 ring-white/15"
                  />
                </figure>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition-colors hover:bg-primary sm:flex"
                >
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </div>

              <div
                onClick={(event) => event.stopPropagation()}
                className="flex shrink-0 items-center justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 sm:pb-6"
              >
                <div className="flex w-full max-w-sm items-center justify-between gap-3 rounded-lg border border-white/15 bg-secondary px-4 py-2 sm:w-auto sm:justify-center sm:px-5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded border border-white/15 bg-white/10 text-white sm:hidden"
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
                          className={`h-2 cursor-pointer rounded-full transition-all ${
                            isActive
                              ? "w-6 bg-accent"
                              : "w-2 bg-white/35 hover:bg-white/65"
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded border border-white/15 bg-white/10 text-white sm:hidden"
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
