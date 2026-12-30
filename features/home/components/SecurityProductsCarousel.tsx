"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent,
  type TransitionEvent,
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

// First 6 match the reference homepage order; extra items slide in seamlessly.
const CURATED_PRODUCTS: ProductCardItem[] = [
  {
    id: "cctv",
    slug: "cctv",
    name: "CCTV Cameras",
    imageUrl: "/assets/images/redesign/prod-cctv.png",
    imageAlt: "White dome CCTV security camera",
    href: "/products/cctv",
  },
  {
    id: "ip-camera",
    slug: "ip-camera",
    name: "IP Cameras",
    imageUrl: "/assets/images/team/ip-camera.jpg",
    imageAlt: "White outdoor bullet IP surveillance camera",
    href: "/products/ip-camera",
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
    name: "Biometric Machines",
    imageUrl: "/assets/images/redesign/prod-biometric.png",
    imageAlt: "Biometric fingerprint attendance and access control machine",
    href: "/products/biometric-machine",
  },
  {
    id: "video-door-phone",
    slug: "video-door-phone",
    name: "Video Door Phones",
    imageUrl: "/assets/images/redesign/prod-vdp.png",
    imageAlt: "White video door phone indoor monitor",
    href: "/products/video-door-phone",
  },
  {
    id: "power-supplies",
    slug: "power-supply",
    name: "Power Supplies",
    imageUrl: "/assets/images/redesign/prod-power-supply.png",
    imageAlt: "Metal perforated SMPS power supply unit for CCTV",
    href: "/products/power-supply",
  },
  {
    id: "networking",
    slug: "networking",
    name: "Networking",
    imageUrl: "/assets/images/redesign/prod-networking.png",
    imageAlt: "16-port black Gigabit Ethernet network switch",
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

  // Merge any additional active hardware products from the backend while keeping the 6 core cards first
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
          .filter(
            (item) => !existingSlugs.has(item.slug) && Boolean(item.imageUrl),
          )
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

  const handleTransitionEnd = useCallback(
    (event: TransitionEvent<HTMLDivElement>) => {
      if (
        !canSlide ||
        event.target !== event.currentTarget ||
        event.propertyName !== "transform"
      ) {
        return;
      }
      if (trackIndex >= effectiveVisible + total) {
        setIsAnimating(false);
        setTrackIndex(
          effectiveVisible + (trackIndex - (effectiveVisible + total)),
        );
      } else if (trackIndex < effectiveVisible) {
        setIsAnimating(false);
        setTrackIndex(trackIndex + total);
      }
    },
    [canSlide, effectiveVisible, total, trackIndex],
  );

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
      aria-label="Popular Security Products"
      className="bg-white pb-14 pt-6 sm:pb-16 lg:pb-20"
    >
      <div className="site-container">
        {/* Header Row */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
          <div>
            <h2 className="flex items-center gap-3 text-[24px] leading-tight font-bold tracking-[-0.025em] text-[#181f29] sm:text-[28px] lg:text-[30px]">
              <span
                aria-hidden="true"
                className="inline-block h-[2.5px] w-8 shrink-0 rounded-full bg-[#f27b1d]"
              />
              <span>Popular Security Products</span>
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[#526071] sm:pl-11 sm:text-[15px]">
              Reliable and high-performance security products for complete
              protection.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3.5">
            <Link
              href="/products#hardware"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0b539b] transition-colors hover:text-[#f27b1d]"
            >
              <span>View All Products</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={stepPrev}
                disabled={!canSlide}
                aria-label="Previous product"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5ecf4] bg-white text-[#181f29] shadow-[0_4px_12px_-6px_rgba(15,35,60,0.16)] transition-colors hover:border-[#0b539b] hover:bg-[#0b539b] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={stepNext}
                disabled={!canSlide}
                aria-label="Next product"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5ecf4] bg-white text-[#181f29] shadow-[0_4px_12px_-6px_rgba(15,35,60,0.16)] transition-colors hover:border-[#0b539b] hover:bg-[#0b539b] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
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
          <div className="-mx-2 overflow-hidden py-3">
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
                    className="group flex h-full flex-col items-center rounded-2xl border border-[#e5ecf4] bg-white px-3 pt-3.5 pb-5 shadow-[0_10px_28px_-18px_rgba(15,35,60,0.18)] transition-all duration-250 hover:-translate-y-1 hover:border-[#0b539b]/35 hover:shadow-[0_18px_36px_-16px_rgba(11,83,155,0.22)]"
                  >
                    <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-[#f8fbff] p-2.5 transition-colors duration-200 group-hover:bg-[#f0f6fe]">
                      <ProductImage
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        width={220}
                        height={220}
                        className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 flex min-h-[2.6em] items-center justify-center line-clamp-2 text-center text-[14px] leading-snug font-bold text-[#181f29] transition-colors group-hover:text-[#0b539b] sm:text-[14.5px]">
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
