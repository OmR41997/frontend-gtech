"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import Link from "next/link";
import { productsService } from "@/features/admin/services/products.service";
import type { ProductRecord } from "@/features/admin/types/admin.types";
import { ProductImage } from "@/features/products/components/ProductImage";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/shared/Icons";

interface ProductCardItem {
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
  imageAlt: string;
  href: string;
}

const AUTOPLAY_INTERVAL_MS = 3200;
const SWIPE_THRESHOLD_PX = 45;

const CURATED_PRODUCTS: ProductCardItem[] = [
  {
    id: "cctv",
    slug: "cctv",
    name: "CCTV Cameras",
    imageUrl: "/assets/images/redesign/prod-cctv.png",
    imageAlt: "Modern white dome CCTV camera",
    href: "/products/cctv",
  },
  {
    id: "dvr",
    slug: "dvr",
    name: "DVR / NVR",
    imageUrl: "/assets/images/redesign/prod-dvr.png",
    imageAlt: "Commercial black DVR and NVR video recorder",
    href: "/products/dvr",
  },
  {
    id: "biometric",
    slug: "biometric-machine",
    name: "Biometric Devices",
    imageUrl: "/assets/images/redesign/prod-biometric.png",
    imageAlt: "Biometric fingerprint attendance and access control device",
    href: "/products/biometric-machine",
  },
  {
    id: "video-door-phone",
    slug: "video-door-phone",
    name: "Video Door Phone",
    imageUrl: "/assets/images/redesign/prod-vdp.png",
    imageAlt: "Video door phone indoor monitor and outdoor intercom camera",
    href: "/products/video-door-phone",
  },
  {
    id: "networking",
    slug: "networking",
    name: "Networking",
    imageUrl: "/assets/images/redesign/prod-networking.png",
    imageAlt: "16-port black Gigabit Ethernet network switch",
    href: "/products/ip-camera",
  },
  {
    id: "power-supplies",
    slug: "power-supply",
    name: "Power Supplies",
    imageUrl: "/assets/images/redesign/prod-power-supply.png",
    imageAlt: "Perforated metal CCTV SMPS power supply unit",
    href: "/products/power-supply",
  },
  {
    id: "ip-camera",
    slug: "ip-camera",
    name: "IP Cameras",
    imageUrl: "/assets/images/team/ip-camera.jpg",
    imageAlt: "White outdoor bullet IP surveillance camera",
    href: "/products/ip-camera",
  },
];

function getViewportVisibleCount(width: number): number {
  if (width >= 1024) return 6;
  if (width >= 640) return 3;
  return 2;
}

function mapProductToCard(product: ProductRecord): ProductCardItem {
  return {
    id: product._id || product.id,
    slug: product.slug,
    name: product.name,
    imageUrl: product.imageUrl,
    imageAlt: product.imageAlt || product.name,
    href: `/products/${product.slug}`,
  };
}

export function SecurityProductsCarousel() {
  const [products, setProducts] = useState<ProductCardItem[]>(CURATED_PRODUCTS);
  const [viewportVisible, setViewportVisible] = useState(6);
  const [trackIndex, setTrackIndex] = useState(6);
  const [isAnimating, setIsAnimating] = useState(true);
  const [pausedByInteraction, setPausedByInteraction] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const snapTimerRef = useRef<number | null>(null);

  // Merge any additional active hardware products from the backend while keeping the 6 core redesign cards first
  useEffect(() => {
    let active = true;
    productsService
      .listPublic({
        category: "hardware",
        limit: 24,
        sortBy: "order",
        orderBy: "asc",
      })
      .then((res) => {
        if (!active || !res.data.length) return;
        const existingSlugs = new Set(CURATED_PRODUCTS.map((p) => p.slug));
        const extraProducts = res.data
          .filter((item) => !existingSlugs.has(item.slug) && Boolean(item.imageUrl))
          .map(mapProductToCard);
        if (!extraProducts.length) return;
        setProducts([...CURATED_PRODUCTS, ...extraProducts]);
      })
      .catch(() => {
        // Keep curated sliding hardware cards when backend API is unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function handleResize() {
      setViewportVisible(getViewportVisibleCount(window.innerWidth));
    }

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
    return () => {
      if (snapTimerRef.current !== null) {
        window.clearTimeout(snapTimerRef.current);
      }
    };
  }, []);

  const total = products.length;
  const effectiveVisible =
    total > 1 ? Math.min(viewportVisible, Math.max(1, total - 1)) : 1;
  const canSlide = total > effectiveVisible;

  const [prevEffective, setPrevEffective] = useState(effectiveVisible);
  if (effectiveVisible !== prevEffective) {
    setPrevEffective(effectiveVisible);
    setIsAnimating(false);
    setTrackIndex(canSlide ? effectiveVisible : 0);
  }

  useEffect(() => {
    if (isAnimating) return;
    const frame = requestAnimationFrame(() => {
      setIsAnimating(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [isAnimating]);

  const extendedItems = useMemo(() => {
    if (!canSlide) return products;
    return [
      ...products.slice(-effectiveVisible),
      ...products,
      ...products.slice(0, effectiveVisible),
    ];
  }, [canSlide, effectiveVisible, products]);

  const stepNext = useCallback(() => {
    if (!canSlide) return;
    setIsAnimating(true);
    setTrackIndex((prev) => {
      const maxTrack = effectiveVisible + total;
      return prev >= maxTrack ? effectiveVisible : prev + 1;
    });
  }, [canSlide, effectiveVisible, total]);

  const stepPrev = useCallback(() => {
    if (!canSlide) return;
    setIsAnimating(true);
    setTrackIndex((prev) => (prev <= 0 ? total : prev - 1));
  }, [canSlide, total]);

  const handleTransitionEnd = useCallback(() => {
    if (!canSlide) return;
    if (trackIndex >= effectiveVisible + total) {
      setIsAnimating(false);
      setTrackIndex(
        effectiveVisible + (trackIndex - (effectiveVisible + total)),
      );
    } else if (trackIndex < effectiveVisible) {
      setIsAnimating(false);
      setTrackIndex(trackIndex + total);
    }
  }, [canSlide, effectiveVisible, total, trackIndex]);

  const paused = !canSlide || pausedByInteraction || tabHidden || reducedMotion;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      stepNext();
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, stepNext]);

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
    setPausedByInteraction(true);
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;
    if (startX !== null && endX !== null) {
      const delta = startX - endX;
      if (Math.abs(delta) > SWIPE_THRESHOLD_PX) {
        if (delta > 0) stepNext();
        else stepPrev();
      }
    }
    if (snapTimerRef.current !== null) {
      window.clearTimeout(snapTimerRef.current);
    }
    snapTimerRef.current = window.setTimeout(() => {
      setPausedByInteraction(false);
    }, 1200);
  }

  const slotCount = extendedItems.length || 1;
  const stepPercent = 100 / slotCount;

  return (
    <section
      id="security-products"
      className="bg-white pb-12 pt-14 sm:pb-14 sm:pt-16"
    >
      <div className="site-container">
        {/* Header Row */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-md">
            <h2 className="text-[30px] leading-tight font-bold tracking-[-0.025em] text-[#102033] sm:text-[34px]">
              Our Products
            </h2>
            <div
              aria-hidden="true"
              className="mt-2 mb-3 h-[3px] w-12 rounded-full bg-[#f26513]"
            />
            <p className="text-[14.5px] leading-relaxed text-[#6b7a8c] sm:text-[15.5px]">
              Reliable security and surveillance products for homes, offices,
              and enterprises.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#0d5ca6] transition-colors hover:text-[#f26513]"
            >
              View All Products
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={stepPrev}
                disabled={!canSlide}
                aria-label="Previous product"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#102033] shadow-2xs transition-colors hover:border-[#0d5ca6] hover:bg-[#0d5ca6] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={stepNext}
                disabled={!canSlide}
                aria-label="Next product"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#102033] shadow-2xs transition-colors hover:border-[#0d5ca6] hover:bg-[#0d5ca6] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Infinite One-by-One Sliding Product Track */}
        <div
          onMouseEnter={() => setPausedByInteraction(true)}
          onMouseLeave={() => setPausedByInteraction(false)}
          onFocusCapture={() => setPausedByInteraction(true)}
          onBlurCapture={() => setPausedByInteraction(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="-mx-2 overflow-hidden py-1">
            <div
              onTransitionEnd={handleTransitionEnd}
              className={`flex will-change-transform ${
                isAnimating
                  ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : "transition-none"
              }`}
              style={{
                width: `${(slotCount / effectiveVisible) * 100}%`,
                transform: `translate3d(-${trackIndex * stepPercent}%, 0, 0)`,
              }}
            >
              {extendedItems.map((product, idx) => (
                <div
                  key={`${product.id}-${idx}`}
                  style={{ width: `${stepPercent}%` }}
                  className="shrink-0 px-2"
                >
                  <Link
                    href={product.href}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/85 bg-[#f3f6fa] p-2 pb-4 shadow-[0_2px_10px_rgba(15,35,60,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0d5ca6]/35 hover:bg-[#edf3f9] hover:shadow-[0_12px_26px_-10px_rgba(13,92,166,0.18)]"
                  >
                    <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-lg bg-white p-3">
                      <ProductImage
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        width={260}
                        height={234}
                        className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3.5 line-clamp-1 text-center text-[13.5px] leading-snug font-bold text-[#102033] transition-colors group-hover:text-[#0d5ca6] sm:text-[14px]">
                      {product.name}
                    </p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
