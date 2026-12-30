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
        <div className="site-container flex min-h-[420px] flex-col justify-center py-14 sm:min-h-[480px] lg:h-[540px] xl:h-[580px]">
          <div className="max-w-2xl space-y-4">
            <div className="h-3.5 w-40 animate-pulse rounded bg-white/15" />
            <div className="h-10 w-full max-w-xl animate-pulse rounded-md bg-white/15 sm:h-12" />
            <div className="h-5 w-full max-w-lg animate-pulse rounded bg-white/10" />
            <div className="h-11 w-48 animate-pulse rounded-md bg-accent/40" />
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

  const scrimClass =
    textAlignment === "center"
      ? "bg-gradient-to-b from-[#061526]/70 via-[#061526]/45 to-[#061526]/75"
      : textAlignment === "right"
        ? "bg-gradient-to-l from-[#061526]/92 via-[#061526]/65 to-[#061526]/20"
        : "bg-gradient-to-r from-[#061526]/92 via-[#061526]/65 to-[#061526]/20";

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
      aria-label="Featured security and IT solutions"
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
      className="relative w-full overflow-hidden bg-[#061526]"
    >
      <div className="relative min-h-[420px] w-full sm:min-h-[480px] lg:h-[540px] xl:h-[580px]">
        {/* Full-bleed backend hero images — rendered as-is */}
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          const isLocal = slide.imageUrl.startsWith("/");
          const altText = slide.imageAlt || slide.title;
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
                  className="object-cover object-center"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slide.imageUrl}
                  alt={isActive ? altText : ""}
                  className="h-full w-full object-cover object-center"
                />
              )}
            </div>
          );
        })}

        {/* Directional dark navy scrim for crisp text legibility */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[1] transition-colors duration-500 ${scrimClass}`}
        />

        {/* Sweeping Brand Orange Curved Corner Ribbons (subtle so image stays clear) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-20 w-full sm:h-24 lg:h-28"
        >
          <path
            d="M0,38 C95,105 185,142 300,160 L0,160 Z"
            fill="#f26513"
            opacity="0.9"
          />
          <path
            d="M1440,38 C1345,105 1255,142 1140,160 L1440,160 Z"
            fill="#f26513"
            opacity="0.9"
          />
        </svg>

        {/* Backend Slide Content — strictly driven by DB fields */}
        <div className="site-container relative z-10 flex h-full min-h-[420px] flex-col justify-center pb-14 pt-12 sm:min-h-[480px] lg:h-[540px] xl:h-[580px]">
          <div
            key={slideKey}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${activeIndex + 1} of ${total}: ${activeSlide.title}`}
            className={`flex max-w-3xl flex-col ${contentAlignClass}`}
          >
            {showCategory ? (
              <p className="mb-3 inline-flex items-center gap-3 text-xs font-bold tracking-[0.14em] text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-[13px]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2.5px] w-10 rounded-full bg-accent"
                />
                {activeSlide.category}
                {textAlignment === "center" ? (
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2.5px] w-10 rounded-full bg-accent"
                  />
                ) : null}
              </p>
            ) : null}

            <h1 className="text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-white drop-shadow-[0_3px_22px_rgba(0,0,0,0.75)] sm:text-4xl lg:text-[54px]">
              {activeSlide.title}
            </h1>

            {activeSlide.subtitle ? (
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed font-medium text-slate-100 drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)] sm:text-lg">
                {activeSlide.subtitle}
              </p>
            ) : null}

            {activeSlide.ctaLabel && activeSlide.ctaHref ? (
              <div className="mt-7">
                <Link
                  href={activeSlide.ctaHref}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(242,101,19,0.75)] transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {activeSlide.ctaLabel}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom Controls (only when multiple active slides exist) */}
        {total > 1 ? (
          <>
            <div className="absolute inset-x-0 bottom-0 z-20 pb-5 sm:pb-6">
              <div className="site-container flex items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label="Choose slide"
                  className="flex items-center gap-2"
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
                            ? "w-8 bg-accent"
                            : "w-2.5 bg-white/60 hover:bg-white"
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous slide"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/25 bg-[#061526]/70 text-white backdrop-blur-xs transition-colors hover:border-accent hover:bg-accent"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next slide"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/25 bg-[#061526]/70 text-white backdrop-blur-xs transition-colors hover:border-accent hover:bg-accent"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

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
