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
import { SITE_INFO } from "@/constants/site";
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

  // Automatic transitions every 5.5s when active and multiple slides exist
  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      goNext();
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [paused, activeIndex, progressKey, goNext]);

  // Keyboard arrow navigation when hero is in view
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
        aria-label="Loading featured services"
        className="relative w-full overflow-hidden bg-secondary"
      >
        <div className="site-container flex min-h-[400px] flex-col justify-center py-14 sm:min-h-[460px] lg:h-[520px] xl:h-[560px]">
          <div className="max-w-2xl space-y-4">
            <div className="h-3.5 w-40 animate-pulse rounded bg-white/15" />
            <div className="h-10 w-full max-w-xl animate-pulse rounded-md bg-white/15 sm:h-12" />
            <div className="h-10 w-3/4 max-w-md animate-pulse rounded-md bg-white/10 sm:h-12" />
            <div className="h-5 w-full max-w-lg animate-pulse rounded bg-white/10" />
            <div className="mt-2 h-11 w-48 animate-pulse rounded-md bg-primary/50" />
          </div>
        </div>
      </section>
    );
  }

  if (error || total === 0) {
    return (
      <section
        id="home"
        aria-label="Featured services"
        className="relative w-full overflow-hidden bg-secondary"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 20% 30%, rgba(24, 112, 184, 0.28), transparent 55%), radial-gradient(ellipse at 85% 75%, rgba(224, 88, 16, 0.16), transparent 50%)",
          }}
        />
        <div className="site-container relative z-10 flex min-h-[400px] flex-col justify-center py-14 sm:min-h-[460px] lg:h-[520px] xl:h-[560px]">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-200 sm:text-[13px]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-7 rounded-full bg-accent"
              />
              {SITE_INFO.name}
            </p>
            <h1 className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[50px]">
              {error ? "Featured Content Unavailable" : SITE_INFO.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-lg">
              {error
                ? error
                : "No active hero slides are published yet. Add and activate slides from the admin panel to display them here."}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {error ? (
                <button
                  type="button"
                  onClick={() => {
                    setLoading(true);
                    setError(null);
                    setReloadKey((k) => k + 1);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  Retry
                </button>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  Contact Us
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const activeSlide = slides[activeIndex] ?? slides[0];
  const slideKey = activeSlide._id || activeSlide.id;
  const textAlignment = activeSlide.textAlignment ?? "left";
  const scrimClass =
    textAlignment === "center"
      ? "bg-[#131a22]/65"
      : textAlignment === "right"
        ? "bg-gradient-to-l from-[#131a22]/94 via-[#131a22]/74 to-[#131a22]/22 sm:via-[#131a22]/68 sm:to-transparent"
        : "bg-gradient-to-r from-[#131a22]/94 via-[#131a22]/74 to-[#131a22]/22 sm:via-[#131a22]/68 sm:to-transparent";
  const contentWrapperAlign =
    textAlignment === "center"
      ? "mx-auto text-center"
      : textAlignment === "right"
        ? "ml-auto text-right"
        : "text-left";
  const subtitleAlign =
    textAlignment === "center"
      ? "mx-auto"
      : textAlignment === "right"
        ? "ml-auto"
        : "";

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
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          const isLocalImage = slide.imageUrl.startsWith("/");
          const altText = slide.imageAlt || slide.title;
          return (
            <div
              key={slide._id || slide.id}
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "z-0 opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
            >
              {isLocalImage ? (
                <Image
                  src={slide.imageUrl}
                  alt={isActive ? altText : ""}
                  fill
                  sizes="100vw"
                  preload={index === 0}
                  className="object-cover object-[70%_center] sm:object-right"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slide.imageUrl}
                  alt={isActive ? altText : ""}
                  className="h-full w-full object-cover object-[70%_center] sm:object-right"
                />
              )}
            </div>
          );
        })}

        {/* Directional dark charcoal scrim for reliable AA/AAA text contrast */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[1] transition-colors duration-500 ${scrimClass}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-[#131a22]/70 to-transparent"
        />

        {/* Single Active Slide Foreground Content (zero duplicate text in DOM) */}
        <div className="site-container relative z-10 flex h-full min-h-[400px] flex-col justify-center pb-16 pt-12 sm:min-h-[460px] sm:pb-20 sm:pt-14 lg:h-[520px] xl:h-[560px]">
          <div
            key={slideKey}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${activeIndex + 1} of ${total}: ${activeSlide.category ?? activeSlide.title}`}
            className={`max-w-2xl ${contentWrapperAlign}`}
          >
            {activeSlide.category ? (
              <p className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-200 sm:text-[13px]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-7 rounded-full bg-accent"
                />
                {activeSlide.category}
              </p>
            ) : null}

            <h1 className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[50px]">
              {activeSlide.title}
            </h1>

            <p className={`mt-5 max-w-xl text-[15px] leading-relaxed text-slate-200 sm:text-lg ${subtitleAlign}`}>
              {activeSlide.subtitle}
            </p>

            {activeSlide.ctaLabel && activeSlide.ctaHref ? (
              <div className="mt-6">
                <Link
                  href={activeSlide.ctaHref}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {activeSlide.ctaLabel}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom Controls Bar (shown when multiple active slides exist) */}
        {total > 1 ? (
          <>
            <div className="absolute inset-x-0 bottom-0 z-20 pb-5 sm:pb-6">
              <div className="site-container flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    role="tablist"
                    aria-label="Choose slide"
                    className="flex items-center gap-2"
                  >
                    {slides.map((slide, index) => {
                      const selected = index === activeIndex;
                      const label = slide.category ?? slide.title;
                      return (
                        <button
                          key={slide._id || slide.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          aria-label={`Show slide ${index + 1}: ${label}`}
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
          </>
        ) : null}
      </div>
    </section>
  );
}
