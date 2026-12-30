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
import { heroesService } from "@/features/admin/services/heroes.service";
import type { HeroRecord } from "@/features/admin/types/admin.types";
import { getApiErrorMessage } from "@/services/api-error";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/shared/Icons";

const SLIDE_INTERVAL_MS = 5500;
const SWIPE_THRESHOLD_PX = 55;

export function HeroSlider() {
  const [slides, setSlides] = useState<HeroRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [progressKey, setProgressKey] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const total = slides.length;
  const paused = hovered || focused || tabHidden || reducedMotion || total <= 1;

  useEffect(() => {
    let active = true;
    heroesService
      .listPublic({ limit: 20, sortBy: "order", orderBy: "asc" })
      .then((res) => {
        if (!active) return;
        setSlides(res.data);
        setActiveIndex(0);
        setProgressKey((prev) => prev + 1);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          getApiErrorMessage(err, "Unable to load hero slides from the server."),
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const goToSlide = useCallback(
    (index: number) => {
      if (total <= 0) return;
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

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    function handleVisibility() {
      setTabHidden(document.visibilityState === "hidden");
    }
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      goNext();
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [paused, activeIndex, progressKey, goNext]);

  useEffect(() => {
    if (total <= 1) return;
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
  }, [total, goPrev, goNext]);

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    if (touchStartXRef.current === null || total <= 1) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
      if (delta > 0) goPrev();
      else goNext();
    }
  }

  if (loading) {
    return (
      <section
        id="home"
        aria-label="Loading featured content"
        className="relative w-full overflow-hidden bg-[#06182c]"
      >
        <div className="site-container flex min-h-[430px] flex-col justify-center py-14 sm:min-h-[480px] lg:h-[520px] xl:h-[560px]">
          <div className="max-w-xl space-y-4">
            <div className="h-3.5 w-36 animate-pulse rounded bg-white/15" />
            <div className="h-11 w-full animate-pulse rounded-md bg-white/15 sm:h-14" />
            <div className="h-5 w-4/5 animate-pulse rounded bg-white/10" />
            <div className="mt-2 flex gap-3">
              <div className="h-11 w-48 animate-pulse rounded-md bg-accent/40" />
              <div className="h-11 w-28 animate-pulse rounded-md bg-white/15" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || total === 0) {
    return (
      <section
        id="home"
        aria-label="Featured content"
        className="relative w-full overflow-hidden bg-[#06182c]"
      >
        <div className="site-container relative z-10 flex min-h-[400px] flex-col items-center justify-center py-14 text-center sm:min-h-[460px]">
          <p className="text-xs font-bold tracking-[0.14em] text-accent uppercase">
            Hero Slider
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            {error ? "Unable to load hero slide" : "No active hero slide"}
          </h1>
          <p className="mt-2 max-w-md text-sm text-slate-300">
            {error ??
              "Activate a hero slide from the admin panel to display it here."}
          </p>
          {error ? (
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setError(null);
                setReloadKey((k) => k + 1);
              }}
              className="mt-5 cursor-pointer rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Retry
            </button>
          ) : null}
        </div>
      </section>
    );
  }

  const activeSlide = slides[activeIndex] ?? slides[0];
  const slideKey = activeSlide._id || activeSlide.id;
  const textAlignment = activeSlide.textAlignment ?? "left";
  const showCategory =
    Boolean(activeSlide.category) &&
    activeSlide.category!.trim().toLowerCase() !==
      activeSlide.title.trim().toLowerCase();

  // Strong directional navy scrim on left keeps every slide crisp (including light showcase image)
  const scrimClass =
    textAlignment === "center"
      ? "bg-gradient-to-b from-[#061526]/75 via-[#061526]/45 to-[#061526]/75"
      : textAlignment === "right"
        ? "bg-gradient-to-l from-[#06182c]/95 via-[#06182c]/78 to-[#06182c]/10"
        : "bg-gradient-to-r from-[#06182c]/96 via-[#06182c]/78 via-45% to-[#06182c]/10";

  const contentAlignClass =
    textAlignment === "center"
      ? "mx-auto items-center text-center"
      : textAlignment === "right"
        ? "ml-auto items-end text-right"
        : "items-start text-left";

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-roledescription="carousel"
      aria-label="Featured security and surveillance solutions"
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
      className="relative w-full overflow-hidden bg-[#06182c]"
    >
      <div className="relative min-h-[430px] w-full sm:min-h-[480px] lg:h-[520px] xl:h-[560px]">
        {/* Full-bleed backend hero images from MongoDB */}
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          const isLocal = slide.imageUrl.startsWith("/");
          const altText = slide.imageAlt || slide.title;
          const imagePosClass =
            slide.textAlignment === "left"
              ? "object-right sm:object-[80%_center] lg:object-right"
              : "object-center";

          return (
            <div
              key={slide._id || slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "z-0 opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
            >
              {isLocal ? (
                <Image
                  src={slide.imageUrl}
                  alt={isActive ? altText : ""}
                  fill
                  sizes="100vw"
                  preload={index === 0}
                  className={`object-cover ${imagePosClass}`}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slide.imageUrl}
                  alt={isActive ? altText : ""}
                  className={`h-full w-full object-cover ${imagePosClass}`}
                />
              )}
            </div>
          );
        })}

        {/* Directional dark navy gradient scrim matching mockup composition */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[1] transition-colors duration-500 ${scrimClass}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-20 bg-gradient-to-t from-[#061526]/70 to-transparent"
        />

        {/* Sweeping Brand Orange Curved Bottom Ribbons (matching mockup) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-24 w-full sm:h-28 lg:h-32"
        >
          <path
            d="M0,18 C110,95 220,140 360,160 L0,160 Z"
            fill="#f26513"
            opacity="0.92"
          />
          <path
            d="M0,62 C105,118 205,148 310,160 L0,160 Z"
            fill="#c74706"
            opacity="0.65"
          />
          <path
            d="M1440,8 C1310,96 1185,140 1050,160 L1440,160 Z"
            fill="#f26513"
            opacity="0.92"
          />
          <path
            d="M1440,56 C1330,115 1220,146 1110,160 L1440,160 Z"
            fill="#c74706"
            opacity="0.65"
          />
        </svg>

        {/* Glowing Orange Security Shield Accent on Right Edge (matching mockup) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-1/2 z-[3] hidden -translate-y-1/2 rounded-2xl border border-accent/55 bg-[#06182c]/55 p-3 shadow-[0_0_30px_rgba(242,101,19,0.55)] backdrop-blur-xs xl:flex"
        >
          <svg
            viewBox="0 0 48 56"
            className="h-12 w-10 text-accent"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 3 42 10v16c0 12.5-7.8 22.8-18 27C13.8 48.8 6 38.5 6 26V10L24 3Z" />
            <rect x="14" y="21" width="15" height="9" rx="2" />
            <path d="m29 24 6-3v9l-6-3" />
            <circle cx="19" cy="25.5" r="1.5" fill="currentColor" />
          </svg>
        </div>

        {/* Slide Content — Mockup Text Layout driven by Backend DB fields */}
        <div className="site-container relative z-10 flex h-full min-h-[430px] flex-col justify-center pb-16 pt-12 sm:min-h-[480px] lg:h-[520px] xl:h-[560px]">
          <div
            key={slideKey}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${activeIndex + 1} of ${total}: ${activeSlide.title}`}
            className={`flex max-w-xl flex-col ${contentAlignClass}`}
          >
            {showCategory ? (
              <p className="mb-3 inline-flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-[13px]">
                <span>{activeSlide.category}</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-[2.5px] w-14 rounded-full bg-accent"
                />
              </p>
            ) : null}

            <h1 className="text-3xl leading-[1.08] font-bold tracking-[-0.025em] text-white drop-shadow-[0_3px_22px_rgba(0,0,0,0.7)] sm:text-4xl lg:text-[52px]">
              {activeSlide.title}
            </h1>

            {activeSlide.subtitle ? (
              <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed font-medium text-slate-100 drop-shadow-[0_2px_14px_rgba(0,0,0,0.7)] sm:text-[16px]">
                {activeSlide.subtitle}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {activeSlide.ctaLabel && activeSlide.ctaHref ? (
                <Link
                  href={activeSlide.ctaHref}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(242,101,19,0.75)] transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {activeSlide.ctaLabel}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              ) : null}

              <Link
                href="/contact"
                className="inline-flex items-center rounded-md border border-white/65 bg-white/5 px-6 py-3 text-[13.5px] font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom-Center Carousel Dots & Side Arrows */}
        {total > 1 ? (
          <>
            <div
              role="tablist"
              aria-label="Choose slide"
              className="absolute inset-x-0 bottom-5 z-20 flex items-center justify-center gap-2.5"
            >
              {slides.map((slide, index) => {
                const selected = index === activeIndex;
                return (
                  <button
                    key={slide._id || slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Show slide ${index + 1}: ${slide.title}`}
                    onClick={() => goToSlide(index)}
                    className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      selected
                        ? "w-2.5 bg-accent ring-2 ring-accent/45"
                        : "w-2.5 bg-white/85 hover:bg-white"
                    }`}
                  />
                );
              })}
            </div>

            {/* Subtle Prev/Next Arrows on Hover / Desktop */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#061526]/65 text-white backdrop-blur-xs transition-colors hover:border-accent hover:bg-accent lg:flex"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#061526]/65 text-white backdrop-blur-xs transition-colors hover:border-accent hover:bg-accent lg:flex"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>

            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/15"
            >
              <div
                key={progressKey}
                data-paused={paused ? "true" : "false"}
                className="hero-slide-progress h-full w-full bg-accent"
              />
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
