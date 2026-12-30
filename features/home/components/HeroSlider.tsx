"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BsAward,
  BsCheckCircle,
  BsHeadset,
  BsPhone,
  BsShieldCheck,
  BsShieldLock,
} from "react-icons/bs";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/shared/Icons";

interface HeroTrustItem {
  label: string;
  icon: "shield" | "headset" | "award" | "phone" | "lock" | "check";
}

interface HeroSlideData {
  id: string;
  eyebrow: string[];
  titleLine1: string;
  titleLine2: string;
  titleHighlight: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageObjectPosition: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  badges: HeroTrustItem[];
}

const SLIDE_INTERVAL_MS = 5500;
const SWIPE_THRESHOLD_PX = 45;

const HERO_SLIDES: HeroSlideData[] = [
  {
    id: "cctv-modern-it",
    eyebrow: ["Security", "Software", "IT Solutions"],
    titleLine1: "CCTV & Security",
    titleLine2: "Solutions with",
    titleHighlight: "Modern IT Services",
    subtitle:
      "From advanced surveillance systems to custom software development, we deliver reliable, end-to-end technology solutions for homes and businesses.",
    image: "/assets/images/redesign/hero-cctv-system.jpg",
    imageAlt:
      "Mounted bullet, dome, and PTZ CCTV cameras with a four-channel live surveillance monitor and black NVR recorder",
    imageObjectPosition: "lg:object-[86%_center]",
    primaryCta: { label: "Explore Products", href: "/products" },
    secondaryCta: { label: "Our Services", href: "/services" },
    badges: [
      { label: "Trusted Solutions", icon: "shield" },
      { label: "Expert Support", icon: "headset" },
      { label: "Reliable & Secure", icon: "award" },
    ],
  },
  {
    id: "ptz-remote-monitoring",
    eyebrow: ["PTZ Cameras", "Mobile Live View", "24/7 Alerts"],
    titleLine1: "Smart Surveillance",
    titleLine2: "with Anytime",
    titleHighlight: "Remote Monitoring",
    subtitle:
      "Watch every corner of your home, shop, or campus live on your phone with high-zoom PTZ speed domes and wireless outdoor IP cameras.",
    image: "/assets/images/hero/hero-surveillance-ptz.jpg",
    imageAlt:
      "White PTZ speed-dome CCTV camera, dual wireless outdoor IP cameras, and smartphone showing live four-camera feed",
    imageObjectPosition: "lg:object-[92%_center]",
    primaryCta: { label: "View IP Cameras", href: "/products/ip-camera" },
    secondaryCta: { label: "Get a Quote", href: "/contact" },
    badges: [
      { label: "Mobile App View", icon: "phone" },
      { label: "24/7 Recording", icon: "shield" },
      { label: "Local Installation", icon: "check" },
    ],
  },
  {
    id: "smart-access-vdp",
    eyebrow: ["Biometrics", "Video Door Phone", "Access Control"],
    titleLine1: "Biometric Access &",
    titleLine2: "Intelligent",
    titleHighlight: "Video Door Phones",
    subtitle:
      "Secure your entrances with face & fingerprint attendance terminals, smart door locks, RFID access control, and crisp indoor VDP monitors.",
    image: "/assets/images/hero/hero-smart-access.jpg",
    imageAlt:
      "Video door phone indoor touchscreen monitor, biometric face and fingerprint terminal, smart lock, and RFID access card",
    imageObjectPosition: "lg:object-[90%_center]",
    primaryCta: { label: "Biometric Systems", href: "/products/biometric-machine" },
    secondaryCta: { label: "Door Phones", href: "/products/video-door-phone" },
    badges: [
      { label: "Smart Entry", icon: "lock" },
      { label: "Accurate Attendance", icon: "check" },
      { label: "AMC Support", icon: "headset" },
    ],
  },
  {
    id: "enterprise-cctv-studio",
    eyebrow: ["Offices", "Institutions", "Retail & Warehouses"],
    titleLine1: "Complete Enterprise",
    titleLine2: "Surveillance &",
    titleHighlight: "IT Infrastructure",
    subtitle:
      "High-uptime commercial DVR/NVR setups, structured cabling, custom business software, and dedicated maintenance tailored for growing teams.",
    image: "/assets/images/hero/hero-cctv-studio.jpg",
    imageAlt:
      "Commercial dome and bullet CCTV cameras paired with a split-screen office surveillance monitor and black NVR box",
    imageObjectPosition: "lg:object-[88%_center]",
    primaryCta: { label: "View Solutions", href: "/industries" },
    secondaryCta: { label: "IT Services", href: "/services" },
    badges: [
      { label: "End-to-End Setup", icon: "award" },
      { label: "Genuine Hardware", icon: "shield" },
      { label: "Fast Response", icon: "headset" },
    ],
  },
];

function HeroBadgeIcon({ icon }: { icon: HeroTrustItem["icon"] }) {
  const cls = "h-7 w-7 text-[#f27b1d] sm:h-8 sm:w-8";
  switch (icon) {
    case "headset":
      return <BsHeadset className={cls} aria-hidden="true" />;
    case "award":
      return <BsAward className={cls} aria-hidden="true" />;
    case "phone":
      return <BsPhone className={cls} aria-hidden="true" />;
    case "lock":
      return <BsShieldLock className={cls} aria-hidden="true" />;
    case "check":
      return <BsCheckCircle className={cls} aria-hidden="true" />;
    case "shield":
    default:
      return <BsShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % slideCount) + slideCount) % slideCount);
    },
    [slideCount],
  );

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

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

  const autoplayPaused = isPaused || tabHidden || reducedMotion;

  useEffect(() => {
    if (autoplayPaused) return;
    const timer = window.setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [autoplayPaused, activeIndex, nextSlide]);

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
    setIsPaused(true);
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;
    if (startX !== null && endX !== null) {
      const delta = startX - endX;
      if (Math.abs(delta) > SWIPE_THRESHOLD_PX) {
        if (delta > 0) nextSlide();
        else prevSlide();
      }
    }
    setIsPaused(false);
  }

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Featured security and IT solutions"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="group relative w-full overflow-hidden bg-gradient-to-br from-[#f9fcff] via-[#eff6fe] to-[#e4effc]"
    >
      {/* Decorative sweeping sky-blue & orange organic wave accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 620"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
      >
        {/* Top-left pale blue curved ribbon */}
        <path
          d="M0,0 L470,0 C340,70 190,105 0,210 Z"
          fill="#d2e6fc"
          fillOpacity="0.62"
        />
        <path
          d="M0,0 L260,0 C180,45 95,80 0,130 Z"
          fill="#b8d6fa"
          fillOpacity="0.42"
        />
        {/* Bottom-left soft curved blue waves */}
        <path
          d="M0,490 C190,535 340,565 560,620 L0,620 Z"
          fill="#dcecfb"
          fillOpacity="0.72"
        />
        <path
          d="M0,555 C160,575 290,595 430,620 L0,620 Z"
          fill="#c4dffb"
          fillOpacity="0.55"
        />
        {/* Upper-right soft warm orange arc framing the corner */}
        <path
          d="M1230,0 C1305,46 1375,86 1440,104 L1440,0 Z"
          fill="#f4923e"
          fillOpacity="0.86"
        />
        <path
          d="M1198,0 C1280,58 1365,104 1440,126 L1440,100 C1375,82 1305,42 1230,0 Z"
          fill="#fde3cb"
          fillOpacity="0.72"
        />
      </svg>

      {/* Bottom curved wave overlay anchoring the hero right corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 140"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 bottom-0 z-[5] hidden h-[82px] w-[50%] lg:block lg:h-[98px]"
      >
        <path
          d="M470,140 C630,116 778,66 900,8 L900,28 C786,84 644,128 515,140 Z"
          fill="#f38b34"
          fillOpacity="0.92"
        />
        <path
          d="M330,140 C525,116 725,76 900,24 L900,140 Z"
          fill="#a4cdf8"
          fillOpacity="0.72"
        />
        <path
          d="M470,140 C625,120 778,92 900,52 L900,140 Z"
          fill="#66a6ef"
          fillOpacity="0.78"
        />
      </svg>

      <div className="relative w-full lg:h-[580px] xl:h-[610px]">
        {/* Cross-fading right-side visual stack */}
        <div className="relative h-[260px] w-full overflow-hidden sm:h-[340px] lg:absolute lg:inset-y-0 lg:right-0 lg:z-[1] lg:h-auto lg:w-[74%] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_30%,black_100%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_30%,black_100%)]">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "scale-100 opacity-100"
                    : "pointer-events-none scale-[1.03] opacity-0"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 74vw"
                  preload={idx === 0}
                  className={`object-cover object-center ${slide.imageObjectPosition}`}
                />
              </div>
            );
          })}
          {/* Soft bottom blend on mobile */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#f2f7fe] to-transparent lg:hidden"
          />
        </div>

        {/* Left-Aligned Active Slide Copy */}
        <div className="site-container relative z-10 flex flex-col justify-center pb-14 pt-4 sm:pb-16 lg:h-full lg:py-16">
          <div
            key={activeSlide.id}
            className="max-w-[540px] transition-opacity duration-500"
          >
            {/* Eyebrow Line */}
            <p className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-semibold tracking-[0.02em] text-[#1e293b] sm:mb-5 sm:text-[14px]">
              {activeSlide.eyebrow.map((item, i) => (
                <span key={item} className="inline-flex items-center gap-3">
                  <span>{item}</span>
                  {i < activeSlide.eyebrow.length - 1 ? (
                    <span className="text-[#94a3b8]" aria-hidden="true">
                      |
                    </span>
                  ) : null}
                </span>
              ))}
            </p>

            {/* Main Headline */}
            <h1 className="text-[34px] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#181f29] sm:text-[44px] lg:text-[52px] xl:text-[56px]">
              {activeSlide.titleLine1}
              <br />
              {activeSlide.titleLine2}
              <br />
              <span className="text-[#0b539b]">{activeSlide.titleHighlight}</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 max-w-[475px] text-[14.5px] leading-[1.6] text-[#455365] sm:mt-5 sm:text-[16.5px]">
              {activeSlide.subtitle}
            </p>

            {/* Dual Pill CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
              <Link
                href={activeSlide.primaryCta.href}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0b539b] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(11,83,155,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#08417b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b539b] sm:px-7 sm:py-3.5 sm:text-[14.5px]"
              >
                <span>{activeSlide.primaryCta.label}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <Link
                href={activeSlide.secondaryCta.href}
                className="inline-flex items-center rounded-full border-[1.5px] border-[#0b539b] bg-white/85 px-6 py-3 text-[14px] font-semibold text-[#0b539b] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#edf5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b539b] sm:px-7 sm:py-3.5 sm:text-[14.5px]"
              >
                {activeSlide.secondaryCta.label}
              </Link>
            </div>

            {/* 3 Orange-Icon Trust Badges */}
            <div className="mt-8 grid max-w-[440px] grid-cols-3 gap-3 sm:mt-10 sm:gap-6">
              {activeSlide.badges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex flex-col items-center gap-1.5 text-center sm:gap-2"
                >
                  <HeroBadgeIcon icon={badge.icon} />
                  <span className="text-[11.5px] leading-tight font-medium text-[#2d3a4b] sm:text-[13px]">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Left / Right Manual Arrow Controls (desktop hover + keyboard focusable) */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous hero slide"
          className="absolute top-1/2 left-4 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#0b539b] shadow-[0_8px_22px_-8px_rgba(11,35,66,0.22)] backdrop-blur-md transition-all duration-200 hover:bg-[#0b539b] hover:text-white focus-visible:opacity-100 md:flex md:opacity-0 md:group-hover:opacity-100 lg:left-6"
        >
          <ChevronLeftIcon className="h-4.5 w-4.5" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next hero slide"
          className="absolute top-1/2 right-4 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#0b539b] shadow-[0_8px_22px_-8px_rgba(11,35,66,0.22)] backdrop-blur-md transition-all duration-200 hover:bg-[#0b539b] hover:text-white focus-visible:opacity-100 md:flex md:opacity-0 md:group-hover:opacity-100 lg:right-6"
        >
          <ChevronRightIcon className="h-4.5 w-4.5" />
        </button>

        {/* Bottom Progress Indicator Dots */}
        <div
          aria-label="Hero slide pagination"
          className="absolute right-0 bottom-4 left-0 z-20 flex items-center justify-center gap-2 sm:bottom-5"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.titleLine1} ${slide.titleHighlight}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative h-2 cursor-pointer overflow-hidden rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-10 bg-[#0b539b]/25 shadow-2xs"
                    : "w-2 bg-[#0b539b]/35 hover:bg-[#0b539b]/65"
                }`}
              >
                {isActive ? (
                  <span
                    key={`progress-${activeIndex}-${autoplayPaused}`}
                    data-paused={autoplayPaused ? "true" : "false"}
                    className="hero-slide-progress block h-full w-full rounded-full bg-[#f27b1d]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
