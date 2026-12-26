"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_SLIDES } from "@/constants/home";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/shared/Icons";

const SLIDE_INTERVAL_MS = 6000;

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
      <div className="relative h-[460px] w-full sm:h-[520px] lg:h-[600px]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const isLight = slide.theme === "light";

          const alignmentClass =
            slide.align === "left"
              ? "items-start text-left"
              : slide.align === "right"
                ? "items-center text-center lg:items-end lg:text-right"
                : "items-center text-center";

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                sizes="100vw"
                preload={index === 0}
                className="object-cover object-center"
              />

              {/* Readability scrim calibrated to slide background */}
              <div
                className={
                  isLight
                    ? "absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-white/30"
                    : "absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/65"
                }
              />

              <div className="site-container relative z-10 flex h-full flex-col justify-center pb-14 pt-6 sm:pb-16 lg:pb-32">
                <div className={`flex flex-col px-8 sm:px-10 lg:px-12 ${alignmentClass}`}>
                  <div className="max-w-xl lg:max-w-2xl">
                    <h1
                      className={`text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl lg:leading-[1.18] ${
                        isLight ? "text-neutral-950" : "text-white"
                      }`}
                    >
                      {slide.titlePrefix}
                      <br />
                      <span
                        className={
                          isLight ? "text-brand-blue" : "text-[#4cb0ff]"
                        }
                      >
                        {slide.titleHighlight}
                      </span>
                      {slide.titleSuffix ? ` ${slide.titleSuffix}` : null}
                    </h1>
                    <p
                      className={`mt-4 text-sm font-medium leading-relaxed sm:text-base lg:text-lg ${
                        isLight ? "text-neutral-800" : "text-white/90"
                      }`}
                    >
                      {slide.subtitle}
                    </p>
                    {slide.cta ? (
                      <div className="mt-6">
                        <Link
                          href={slide.cta.href}
                          className="inline-block bg-brand-orange px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow transition-colors hover:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          {slide.cta.label}
                        </Link>
                      </div>
                    ) : null}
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
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 cursor-pointer rounded-full bg-black/45 p-2 text-white transition-colors hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-5 sm:p-2.5 lg:top-[44%]"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 cursor-pointer rounded-full bg-black/45 p-2 text-white transition-colors hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:p-2.5 lg:top-[44%]"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>

        {/* Dot Indicators */}
        <div
          className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-6 lg:bottom-24"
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
              className={`h-2.5 cursor-pointer rounded-full transition-all ${
                index === activeIndex
                  ? "w-7 bg-brand-orange"
                  : "w-2.5 bg-white/70 hover:bg-white"
              }`}
            />
          ))}
        </div>

        {/* Bottom Accent Bar matching original Revolution Slider timer */}
        <div className="absolute bottom-0 left-0 right-0 z-20 h-[5px] bg-[#a6d8ec]/40">
          <div
            className="h-full bg-[#a6d8ec] transition-all duration-500"
            style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}
