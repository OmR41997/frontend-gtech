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

  const selectSlide = useCallback((nextIndex: number) => {
    setActiveIndex((nextIndex + total) % total);
    setSlideKey((k) => k + 1);
    remainingRef.current = SLIDE_DELAY_MS;
    startedAtRef.current = Date.now();
  }, [total]);

  const goPrev = useCallback(() => {
    selectSlide(activeIndex - 1);
  }, [activeIndex, selectSlide]);

  const goNext = useCallback(() => {
    selectSlide(activeIndex + 1);
  }, [activeIndex, selectSlide]);

  // Pause autoplay when hero leaves viewport (matching Revolution Slider viewPort outof:"pause")
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInViewport(Boolean(entry?.isIntersecting));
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

  // Scroll parallax (matching Revolution Slider parallax type:"scroll", data-bgparallax="10")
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
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.max(-rect.height, Math.min(rect.height, -rect.top));
      setParallaxY(Math.round(progress * 0.24));
      rafId = null;
    }

    function onScroll() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    }

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Horizontal keyboard navigation (matching keyboardNavigation:"on")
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
      if (event.key === "ArrowLeft") {
        goPrev();
      } else if (event.key === "ArrowRight") {
        goNext();
      }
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
      {/* Heights matching official Revolution Slider responsiveLevels/gridheight: [600, 550, 500, 450] */}
      <div className="relative h-[450px] w-full overflow-hidden sm:h-[500px] lg:h-[550px] xl:h-[600px]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const isLight = slide.theme === "light";
          const isOfficialReadMore = slide.id === "software-provider";

          const positionClass =
            slide.align === "left"
              ? "items-start justify-start pt-16 text-left sm:pt-24 lg:pt-[110px]"
              : slide.align === "right"
                ? "items-center justify-start pt-16 text-center lg:items-start lg:pl-[46%] lg:pt-[110px] lg:text-left"
                : "items-center justify-start pt-20 text-center sm:pt-28 lg:pt-[135px]";

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
            >
              {/* Parallax background layer (data-bgparallax="10") */}
              <div
                className="absolute -inset-y-16 inset-x-0 will-change-transform"
                style={{
                  transform: `translate3d(0, ${parallaxY}px, 0)`,
                }}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  sizes="100vw"
                  preload={index === 0}
                  className="object-cover object-center"
                />
              </div>

              {/* Subtle light readability scrim only on light slide 4 where artwork sits in center */}
              {slide.id === "domain-hosting-seo" ? (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-white/35"
                />
              ) : null}

              {/* Caption Layer container */}
              <div
                className={`site-container relative z-10 flex h-full flex-col pb-16 lg:pb-24 ${positionClass}`}
              >
                {isActive ? (
                  <div key={slideKey} className="max-w-[660px]">
                    {/* Masked top-drop headline (y:[-100%] -> 0, 1500ms, Power3.easeInOut) */}
                    <div className="overflow-hidden">
                      <h1
                        className={`hero-caption-drop font-extrabold leading-[1.2] tracking-tight ${
                          slide.id === "software-provider"
                            ? "text-3xl sm:text-[42px] lg:text-[52px]"
                            : slide.id === "effective-website"
                              ? "text-3xl sm:text-[40px] lg:text-[48px]"
                              : "text-3xl sm:text-[36px] lg:text-[42px]"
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
                      </h1>
                    </div>

                    {/* Masked top-drop subtitle */}
                    <div className="mt-4 overflow-hidden">
                      <p
                        className={`hero-caption-drop-delayed text-[13px] font-semibold leading-relaxed sm:text-base lg:text-[17px] ${
                          isLight ? "text-neutral-900" : "text-white/95"
                        }`}
                      >
                        {slide.subtitle}
                      </p>
                    </div>

                    {/* Official Slide 3 Read More button */}
                    {isOfficialReadMore && slide.cta ? (
                      <div className="mt-6 overflow-hidden">
                        <div className="hero-caption-drop-btn inline-block">
                          <Link
                            href={slide.cta.href}
                            className="group/cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-brand-orange/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-orange/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[13px]"
                          >
                            {slide.cta.label}
                            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                          </Link>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}

        {/* Zeus-style arrows with hover thumbnail preview (hidden on mobile <600px, shown on hover) */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="group/arrow absolute left-6 top-1/2 z-20 hidden h-[60px] w-[60px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition-all duration-200 hover:bg-black/75 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex sm:group-hover:opacity-100 lg:top-[44%]"
        >
          <ChevronLeftIcon className="relative z-10 h-6 w-6" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full opacity-0 transition-opacity duration-200 group-hover/arrow:opacity-90"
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
          className="group/arrow absolute right-6 top-1/2 z-20 hidden h-[60px] w-[60px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition-all duration-200 hover:bg-black/75 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex sm:group-hover:opacity-100 lg:top-[44%]"
        >
          <ChevronRightIcon className="relative z-10 h-6 w-6" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full opacity-0 transition-opacity duration-200 group-hover/arrow:opacity-90"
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

        {/* Metis-style circular bullets with hover thumbnail preview */}
        <div
          className="absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 transition-opacity duration-200 sm:flex sm:opacity-0 sm:group-hover:opacity-100 lg:bottom-24"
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
                {/* Metis thumbnail tooltip */}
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

        {/* Official Revolution Slider 5px bottom timer bar: rgba(166, 216, 236, 1) */}
        <div className="absolute bottom-0 left-0 right-0 z-20 h-[5px] bg-transparent">
          <div
            key={slideKey}
            data-paused={paused ? "true" : "false"}
            className="hero-timer-bar h-full w-full bg-[#a6d8ec]"
          />
        </div>
      </div>
    </section>
  );
}
