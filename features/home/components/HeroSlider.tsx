"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_SLIDES } from "@/constants/home";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/shared/Icons";

const SLIDE_INTERVAL_MS = 5500;
const SWIPE_THRESHOLD_PX = 55;

const SLIDE_META: Record<string, { category: string }> = {
  "custom-software": { category: "Custom Software Development" },
  "web-development": { category: "Website Development" },
  "mobile-development": { category: "Mobile Application Development" },
  "security-solutions": { category: "CCTV & Security Solutions" },
};

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressKey, setProgressKey] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const total = HERO_SLIDES.length;
  const paused = hovered || focused || tabHidden || reducedMotion;

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex((index + total) % total);
      setProgressKey((prev) => prev + 1);
    },
    [total],
  );

  const goPrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  const goNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Pause autoplay when browser tab is inactive
  useEffect(() => {
    function handleVisibility() {
      setTabHidden(document.visibilityState === "hidden");
    }
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Automatic transitions every 5.5s when active
  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      goNext();
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [paused, activeIndex, progressKey, goNext]);

  // Keyboard arrow navigation when hero is in view
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT"
      ) {
        return;
      }
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 80 || rect.top > window.innerHeight - 80) return;

      if (event.key === "ArrowLeft") goPrev();
      else if (event.key === "ArrowRight") goNext();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goPrev, goNext]);

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
      if (delta > 0) goPrev();
      else goNext();
    }
  }

  const activeSlide = HERO_SLIDES[activeIndex];
  const activeMeta = SLIDE_META[activeSlide.id];

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-roledescription="carousel"
      aria-label="Featured services"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-secondary"
    >
      <div className="relative min-h-[400px] w-full sm:min-h-[460px] lg:h-[520px] xl:h-[560px]">
        {/* Background Slide Images — smooth controlled fade, no zoom */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "z-0 opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={isActive ? slide.imageAlt : ""}
                fill
                sizes="100vw"
                preload={index === 0}
                className="object-cover object-[70%_center] sm:object-right"
              />
            </div>
          );
        })}

        {/* Directional dark charcoal scrim for reliable AA/AAA text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#131a22]/94 via-[#131a22]/74 to-[#131a22]/22 sm:via-[#131a22]/68 sm:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-[#131a22]/70 to-transparent"
        />

        {/* Single Active Slide Foreground Content (zero duplicate text in DOM) */}
        <div className="site-container relative z-10 flex h-full min-h-[400px] flex-col justify-center pb-16 pt-12 sm:min-h-[460px] sm:pb-20 sm:pt-14 lg:h-[520px] xl:h-[560px]">
          <div
            key={activeSlide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${activeIndex + 1} of ${total}: ${activeMeta?.category ?? activeSlide.titlePrefix}`}
            className="max-w-2xl"
          >
            {activeMeta?.category ? (
              <p className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-200 sm:text-[13px]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-7 rounded-full bg-accent"
                />
                {activeMeta.category}
              </p>
            ) : null}

            <h1 className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[50px]">
              {`${activeSlide.titlePrefix} ${activeSlide.titleHighlight}`}
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-200 sm:text-lg">
              {activeSlide.subtitle}
            </p>

            {activeSlide.cta ? (
              <div className="mt-6">
                <Link
                  href={activeSlide.cta.href}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {activeSlide.cta.label}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom Controls Bar: Pagination Dots + Counter + Prev/Next */}
        <div className="absolute inset-x-0 bottom-0 z-20 pb-5 sm:pb-6">
          <div className="site-container flex items-center justify-between gap-4">
            {/* Pagination Indicators */}
            <div className="flex items-center gap-4">
              <div
                role="tablist"
                aria-label="Choose slide"
                className="flex items-center gap-2"
              >
                {HERO_SLIDES.map((slide, index) => {
                  const selected = index === activeIndex;
                  const meta = SLIDE_META[slide.id];
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`Show slide ${index + 1}: ${meta?.category ?? slide.titlePrefix}`}
                      onClick={() => goToSlide(index)}
                      className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        selected
                          ? "w-9 bg-accent"
                          : "w-2.5 bg-white/45 hover:bg-white/80"
                      }`}
                    />
                  );
                })}
              </div>

              <span className="text-xs font-medium tabular-nums text-slate-200">
                {`${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
              </span>
            </div>

            {/* Previous / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/25 bg-secondary/65 text-white backdrop-blur-xs transition-colors hover:border-white/50 hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/25 bg-secondary/65 text-white backdrop-blur-xs transition-colors hover:border-white/50 hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Subtle Bottom Progress Line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/15"
        >
          <div
            key={progressKey}
            data-paused={paused ? "true" : "false"}
            className="hero-slide-progress h-full w-full bg-primary"
          />
        </div>
      </div>
    </section>
  );
}
