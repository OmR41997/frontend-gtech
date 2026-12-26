"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HERO_SLIDES } from "@/constants/home";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/shared/Icons";

const SLIDE_DELAY_MS = 9000;
const SWIPE_THRESHOLD_PX = 75;

const SLIDE_BACKDROP_CLASS: Record<string, string> = {
  "effective-website":
    "bg-gradient-to-b from-[#c8d0db] via-[#dde3eb] to-[#f5f6f8]",
  "security-products": "bg-[#010101]",
  "software-provider": "bg-[#010204]",
  "domain-hosting-seo":
    "bg-gradient-to-r from-[#7e95a3] via-[#dfe3dc] to-[#869ca7]",
};

const SLIDE_ENTER_CLASS = [
  "hero-bg-enter-fade",
  "hero-bg-enter-left",
  "hero-bg-enter-right",
  "hero-bg-enter-rise",
] as const;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideKey, setSlideKey] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const [parallaxY, setParallaxY] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const remainingRef = useRef<number>(SLIDE_DELAY_MS);
  const startedAtRef = useRef<number>(0);

  const total = HERO_SLIDES.length;
  const paused = hovered || !inViewport;

  const selectSlide = useCallback(
    (nextIndex: number) => {
      setActiveIndex((nextIndex + total) % total);
      setSlideKey((k) => k + 1);
      remainingRef.current = SLIDE_DELAY_MS;
      startedAtRef.current = Date.now();
    },
    [total],
  );

  const goPrev = useCallback(() => {
    selectSlide(activeIndex - 1);
  }, [activeIndex, selectSlide]);

  const goNext = useCallback(() => {
    selectSlide(activeIndex + 1);
  }, [activeIndex, selectSlide]);

  // Pause autoplay when hero leaves viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInViewport(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Autoplay with pause/resume preserving remaining slide time
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    if (paused) {
      if (startedAtRef.current > 0) {
        const elapsed = Date.now() - startedAtRef.current;
        remainingRef.current = Math.max(0, remainingRef.current - elapsed);
        startedAtRef.current = 0;
      }
      return;
    }

    startedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      goNext();
    }, remainingRef.current);

    return () => window.clearTimeout(timer);
  }, [paused, activeIndex, slideKey, goNext]);

  // Scroll parallax on desktop (>=1024px) that stays at 0 at rest so the full 1920:875 image is never cropped
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId: number | null = null;

    function updateParallax() {
      const el = sectionRef.current;
      if (!el || window.innerWidth < 1024) {
        setParallaxY(0);
        rafId = null;
        return;
      }
      const rect = el.getBoundingClientRect();
      // Only translate downward once the hero top scrolls past the viewport top (prevents top gap and resting crop)
      const scrolledPast = Math.max(0, Math.min(rect.height, -rect.top));
      setParallaxY(Math.round(scrolledPast * 0.24));
      rafId = null;
    }

    function onScroll() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    }

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Keyboard arrow navigation when hero is visible
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (!inViewport) return;
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        document.activeElement?.tagName === "SELECT"
      ) {
        return;
      }
      if (event.key === "ArrowLeft") goPrev();
      else if (event.key === "ArrowRight") goNext();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [inViewport, goPrev, goNext]);

  function handleTouchStart(event: React.TouchEvent<HTMLElement>) {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLElement>) {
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
  const prevSlide = HERO_SLIDES[(activeIndex - 1 + total) % total];
  const nextSlide = HERO_SLIDES[(activeIndex + 1) % total];

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Featured highlights"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="group relative w-full overflow-hidden bg-white"
    >
      {/* MOBILE (<640px): Complete uncropped hero stretched cleanly to 16:9 so zero image area is hidden */}
      <div className="relative flex aspect-[16/9] min-h-[215px] max-h-[300px] w-full flex-col justify-center overflow-hidden sm:hidden">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const isLight = slide.theme === "light";
          const backdropClass =
            SLIDE_BACKDROP_CLASS[slide.id] ??
            (isLight ? "bg-[#dce3ea]" : "bg-[#081016]");
          const enterClass = SLIDE_ENTER_CLASS[index % SLIDE_ENTER_CLASS.length];

          const scrimClass = isLight
            ? "bg-gradient-to-t from-white/75 via-white/45 to-white/25"
            : "bg-gradient-to-t from-[#030b11]/75 via-[#030b11]/40 to-[#030b11]/25";

          return (
            <div
              key={`mobile-slide-${slide.id}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[1000ms] ease-in-out ${backdropClass} ${
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
            >
              <div
                key={
                  isActive
                    ? `mobile-bg-active-${slideKey}`
                    : `mobile-bg-idle-${slide.id}`
                }
                className={`absolute inset-0 ${isActive ? enterClass : ""}`}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  sizes="100vw"
                  preload={index === 0}
                  className="object-fill"
                />
              </div>

              {/* Light directional scrim keeps complete artwork vivid while keeping overlay text readable */}
              <div aria-hidden="true" className={`absolute inset-0 ${scrimClass}`} />
            </div>
          );
        })}

        {/* Centered overlaid caption inside the same full-bleed frame */}
        <div className="relative z-20 mx-auto w-full px-11 pb-8 pt-5 text-center">
          <div key={`mobile-cap-${slideKey}`}>
            <div className="overflow-hidden">
              <h1
                className={`hero-caption-drop text-[18px] font-extrabold leading-[1.18] tracking-tight ${
                  activeSlide.theme === "dark"
                    ? "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                    : "text-brand-navy drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]"
                }`}
              >
                {activeSlide.titlePrefix}{" "}
                <span
                  className={
                    activeSlide.theme === "dark"
                      ? "text-[#4cb0ff]"
                      : "text-brand-blue"
                  }
                >
                  {activeSlide.titleHighlight}
                </span>
                {activeSlide.titleSuffix ? ` ${activeSlide.titleSuffix}` : null}
              </h1>
            </div>

            <div className="mx-auto mt-1.5 max-w-[300px] overflow-hidden">
              <p
                className={`hero-caption-drop-delayed text-[11px] font-medium leading-snug ${
                  activeSlide.theme === "dark"
                    ? "text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]"
                    : "text-slate-900 drop-shadow-[0_1px_4px_rgba(255,255,255,0.85)]"
                }`}
              >
                {activeSlide.subtitle}
              </p>
            </div>

            {activeSlide.cta ? (
              <div className="mt-2.5 overflow-hidden">
                <div className="hero-caption-drop-btn inline-block">
                  <Link
                    href={activeSlide.cta.href}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-brand-orange/30 transition-transform active:scale-95"
                  >
                    {activeSlide.cta.label}
                    <ArrowRightIcon className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Compact side touch arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white transition-colors active:bg-brand-orange"
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white transition-colors active:bg-brand-orange"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>

        {/* Pagination dots inside the hero bottom */}
        <div
          className="absolute bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5"
          role="tablist"
          aria-label="Hero slide pagination"
        >
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={`mobile-dot-${slide.id}`}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => selectSlide(index)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-6 bg-brand-orange shadow-sm"
                  : activeSlide.theme === "dark"
                    ? "w-2 bg-white/55"
                    : "w-2 bg-brand-navy/35"
              }`}
            />
          ))}
        </div>
      </div>

      {/* TABLET, LAPTOP & DESKTOP (>=640px): Sharp full-width 1920:875 banner matching official site */}
      <div className="relative hidden aspect-[1920/875] max-h-[875px] w-full overflow-hidden sm:block">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const isLight = slide.theme === "light";
          const isSeoSlide = slide.id === "domain-hosting-seo";
          const backdropClass =
            SLIDE_BACKDROP_CLASS[slide.id] ??
            (isLight ? "bg-[#dce3ea]" : "bg-[#081016]");
          const enterClass = SLIDE_ENTER_CLASS[index % SLIDE_ENTER_CLASS.length];

          const captionZoneClass =
            slide.id === "effective-website"
              ? "left-[5%] right-[46%] top-0 bottom-0 justify-start text-left lg:bottom-16 xl:bottom-20"
              : slide.id === "security-products"
                ? "left-[32%] right-[32%] top-0 bottom-0 justify-center text-center lg:bottom-16 xl:bottom-20"
                : slide.id === "software-provider"
                  ? "left-[49%] right-[5%] top-0 bottom-0 justify-start text-left lg:bottom-16 xl:bottom-20"
                  : "left-[34%] right-[35%] top-[31%] bottom-0 justify-center text-center lg:bottom-16 xl:bottom-20";

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${backdropClass} ${
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
            >
              {/* Share the exact 1920:875 frame between image and caption so artwork stays 100% sharp & unobstructed */}
              <div
                className="relative mx-auto aspect-[1920/875] h-full max-w-[1920px] will-change-transform"
                style={{
                  transform:
                    parallaxY > 0
                      ? `translate3d(0, ${parallaxY}px, 0)`
                      : undefined,
                }}
              >
                <div
                  key={isActive ? `bg-active-${slideKey}` : `bg-idle-${slide.id}`}
                  className={`absolute inset-0 ${isActive ? enterClass : ""}`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    sizes="(max-width: 1920px) 100vw, 1920px"
                    preload={index === 0}
                    className="object-cover object-center"
                  />
                </div>

                {/* Flex-centered zone kept separate from transition translate so Tailwind never overrides vertical centering */}
                <div
                  className={`absolute z-10 flex items-center ${captionZoneClass} ${
                    isActive ? "" : "pointer-events-none"
                  }`}
                >
                  <div
                    key={isActive ? `cap-active-${slideKey}` : `cap-idle-${slide.id}`}
                    className={`w-full transition-all duration-700 ease-in-out ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        role="heading"
                        aria-level={1}
                        className={`font-extrabold leading-[1.16] tracking-tight ${
                          isActive ? "hero-caption-drop" : ""
                        } ${
                          slide.id === "software-provider"
                            ? "text-[clamp(18px,2.95vw,54px)]"
                            : slide.id === "effective-website"
                              ? "text-[clamp(18px,2.85vw,52px)]"
                              : isSeoSlide
                                ? "text-[clamp(14px,2.0vw,36px)]"
                                : "text-[clamp(15px,2.2vw,40px)]"
                        } ${isLight ? "text-black" : "text-white"}`}
                      >
                        {slide.titlePrefix}
                        <br />
                        <span
                          className={
                            isLight ? "text-brand-blue" : "text-[#2c97e6]"
                          }
                        >
                          {slide.titleHighlight}
                        </span>
                        {slide.titleSuffix ? ` ${slide.titleSuffix}` : null}
                      </p>
                    </div>

                    <div
                      className={`mt-2 overflow-hidden md:mt-2.5 lg:mt-3.5 ${
                        slide.align === "center" ? "mx-auto max-w-[96%]" : "max-w-[92%]"
                      }`}
                    >
                      <p
                        className={`font-medium leading-[1.55] ${
                          isActive ? "hero-caption-drop-delayed" : ""
                        } ${
                          isSeoSlide
                            ? "text-[clamp(9.5px,0.95vw,15.5px)]"
                            : slide.id === "security-products"
                              ? "text-[clamp(9.5px,0.98vw,16px)]"
                              : "text-[clamp(10px,1.1vw,18px)]"
                        } ${isLight ? "text-slate-700" : "text-white/90"}`}
                      >
                        {slide.subtitle}
                      </p>
                    </div>

                    {slide.cta ? (
                      <div className="mt-3 overflow-hidden md:mt-3.5 lg:mt-4 xl:mt-5">
                        <div
                          className={`inline-block ${
                            isActive ? "hero-caption-drop-btn" : ""
                          }`}
                        >
                          <Link
                            href={slide.cta.href}
                            tabIndex={isActive ? undefined : -1}
                            className="group/cta inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-brand-orange/30 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-orange/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:px-4 md:py-2 md:text-[10.5px] lg:gap-2 lg:px-5 lg:py-2.5 lg:text-[12px] xl:px-6 xl:py-2.5 xl:text-[12.5px]"
                          >
                            {slide.cta.label}
                            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 lg:h-4 lg:w-4" />
                          </Link>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Touch arrows on tablet, Zeus hover-thumbnail arrows on laptop/desktop */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="group/arrow absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/35 text-white transition-all duration-200 hover:bg-black/70 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:left-3 lg:h-[46px] lg:w-[46px] lg:opacity-0 lg:group-hover:opacity-100 xl:left-4 xl:h-[52px] xl:w-[52px]"
        >
          <ChevronLeftIcon className="relative z-10 h-5 w-5 lg:h-6 lg:w-6" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden overflow-hidden rounded-full opacity-0 transition-opacity duration-200 group-hover/arrow:opacity-90 lg:block"
          >
            <Image
              src={prevSlide.image}
              alt=""
              fill
              sizes="60px"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-black/35" />
          </span>
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="group/arrow absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/35 text-white transition-all duration-200 hover:bg-black/70 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:right-3 lg:h-[46px] lg:w-[46px] lg:opacity-0 lg:group-hover:opacity-100 xl:right-4 xl:h-[52px] xl:w-[52px]"
        >
          <ChevronRightIcon className="relative z-10 h-5 w-5 lg:h-6 lg:w-6" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden overflow-hidden rounded-full opacity-0 transition-opacity duration-200 group-hover/arrow:opacity-90 lg:block"
          >
            <Image
              src={nextSlide.image}
              alt=""
              fill
              sizes="60px"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-black/35" />
          </span>
        </button>

        {/* Visible compact dots on tablet, Metis hover-thumbnail bullets on laptop/desktop */}
        <div
          className="absolute bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 transition-opacity duration-200 lg:bottom-[74px] lg:opacity-0 lg:group-hover:opacity-100 xl:bottom-[90px]"
          role="tablist"
          aria-label="Hero slide pagination"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => selectSlide(index)}
                className={`group/bullet relative flex h-4 w-4 cursor-pointer items-center justify-center rounded-full border-2 transition-colors ${
                  isSelected
                    ? "border-brand-blue bg-white"
                    : "border-white/80 bg-black/30 hover:border-white hover:bg-white/70"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected ? "bg-brand-blue" : "bg-transparent"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none invisible absolute bottom-6 left-1/2 h-11 w-20 -translate-x-1/2 overflow-hidden rounded border-2 border-white opacity-0 shadow-lg transition-all duration-150 group-hover/bullet:visible group-hover/bullet:opacity-100"
                >
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Shared 5px official Revolution Slider timer bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 h-[5px] bg-transparent">
        <div
          key={slideKey}
          data-paused={paused ? "true" : "false"}
          className="hero-timer-bar h-full w-full bg-[#a6d8ec]"
        />
      </div>
    </section>
  );
}
