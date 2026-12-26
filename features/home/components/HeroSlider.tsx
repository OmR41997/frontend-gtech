"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_SLIDES } from "@/constants/home";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/shared/Icons";

const SLIDE_INTERVAL_MS = 6500;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = HERO_SLIDES.length;

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused, total]);

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % total);
  }

  return (
    <section
      id="home"
      aria-label="Featured highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden bg-brand-navy"
    >
      <div className="relative h-[470px] w-full sm:h-[540px] lg:h-[620px]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const isLight = slide.theme === "light";

          const alignmentClass =
            slide.align === "left"
              ? "items-start text-left"
              : slide.align === "right"
                ? "items-center text-center lg:items-end lg:text-right"
                : "items-center text-center";

          const ctaJustify =
            slide.align === "left"
              ? "justify-start"
              : slide.align === "right"
                ? "justify-center lg:justify-end"
                : "justify-center";

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                sizes="100vw"
                preload={index === 0}
                className="scale-[1.01] object-cover object-center"
              />

              {/* Rich brand-calibrated readability scrim */}
              <div
                className={
                  isLight
                    ? "absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40"
                    : "absolute inset-0 bg-gradient-to-br from-brand-navy/88 via-brand-navy/65 to-brand-blue-deep/55"
                }
              />

              <div className="site-container relative z-10 flex h-full flex-col justify-center pb-14 pt-6 sm:pb-16 lg:pb-32">
                <div
                  className={`flex flex-col px-8 sm:px-10 lg:px-12 ${alignmentClass}`}
                >
                  <div className="max-w-xl lg:max-w-2xl">
                    <h1
                      className={`text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[52px] ${
                        isLight ? "text-brand-navy" : "text-white"
                      }`}
                    >
                      {slide.titlePrefix}
                      <br />
                      <span
                        className={
                          isLight ? "text-brand-blue" : "text-[#5ec0ff]"
                        }
                      >
                        {slide.titleHighlight}
                      </span>
                      {slide.titleSuffix ? ` ${slide.titleSuffix}` : null}
                    </h1>

                    <p
                      className={`mt-4 text-sm font-medium leading-relaxed sm:text-base lg:text-[17.5px] ${
                        isLight ? "text-slate-700" : "text-white/90"
                      }`}
                    >
                      {slide.subtitle}
                    </p>

                    <div
                      className={`mt-7 flex flex-wrap items-center gap-3 ${ctaJustify}`}
                    >
                      {slide.cta ? (
                        <Link
                          href={slide.cta.href}
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-brand-orange/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-orange/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[13px]"
                        >
                          {slide.cta.label}
                          <ArrowRightIcon className="h-4 w-4" />
                        </Link>
                      ) : null}

                      <Link
                        href="/contact"
                        className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs font-bold uppercase tracking-wider backdrop-blur-sm transition-all hover:-translate-y-0.5 sm:text-[13px] ${
                          isLight
                            ? "border-brand-navy/25 bg-white/75 text-brand-navy hover:border-brand-navy hover:bg-brand-navy hover:text-white"
                            : "border-white/35 bg-white/10 text-white hover:border-white hover:bg-white hover:text-brand-navy"
                        }`}
                      >
                        Contact Us
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-brand-navy/55 text-white shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:border-brand-orange hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-5 sm:h-11 sm:w-11 lg:top-[44%]"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-brand-navy/55 text-white shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:border-brand-orange hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:h-11 sm:w-11 lg:top-[44%]"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>

        {/* Dot Indicators */}
        <div
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-brand-navy/35 px-3 py-1.5 backdrop-blur-sm lg:bottom-24"
          role="tablist"
          aria-label="Hero slide pagination"
        >
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-7 bg-brand-orange"
                  : "w-2 bg-white/70 hover:bg-white"
              }`}
            />
          ))}
        </div>

        {/* Sleek bottom progress accent */}
        <div className="absolute bottom-0 left-0 right-0 z-20 h-[3px] bg-white/20">
          <div
            className="h-full bg-gradient-to-r from-brand-blue via-[#5ec0ff] to-brand-orange transition-all duration-500"
            style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}
