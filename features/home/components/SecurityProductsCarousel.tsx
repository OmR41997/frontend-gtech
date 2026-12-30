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
import { getApiErrorMessage } from "@/services/api-error";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const AUTOPLAY_INTERVAL_MS = 3200;
const SWIPE_THRESHOLD_PX = 45;

function getViewportVisibleCount(width: number): number {
  if (width >= 1280) return 4;
  if (width >= 1024) return 3;
  if (width >= 640) return 2;
  return 1;
}

/**
 * Responsive infinite one-by-one hardware carousel backed by GET /products?category=hardware.
 * Shows featured products first followed by remaining active hardware so items continuously slide.
 */
export function SecurityProductsCarousel() {
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [viewportVisible, setViewportVisible] = useState(4);
  const [trackIndex, setTrackIndex] = useState(4);
  const [isAnimating, setIsAnimating] = useState(true);
  const [pausedByInteraction, setPausedByInteraction] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const snapTimerRef = useRef<number | null>(null);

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
        if (!active) return;
        const featured = res.data.filter((item) => item.isFeatured);
        const others = res.data.filter((item) => !item.isFeatured);
        const ordered = [...featured, ...others];
        const visible = getViewportVisibleCount(
          typeof window !== "undefined" ? window.innerWidth : 1280,
        );
        const effective =
          ordered.length > 1
            ? Math.min(visible, Math.max(1, ordered.length - 1))
            : 1;
        setProducts(ordered);
        setViewportVisible(visible);
        setIsAnimating(false);
        setTrackIndex(ordered.length > effective ? effective : 0);
        requestAnimationFrame(() => {
          if (active) setIsAnimating(true);
        });
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          getApiErrorMessage(err, "Unable to load hardware products."),
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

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

  const paused =
    !canSlide || pausedByInteraction || tabHidden || reducedMotion || loading;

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
      className="relative bg-gradient-to-b from-white via-white to-surface/65 py-12 sm:py-14 lg:py-20"
    >
      <div className="site-container">
        <ScrollReveal variant="up">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:mb-10 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="15+ Years of Trust · Homes, Offices & Institutions"
              title="Next-Gen CCTV & Smart Security Products"
              description="Complete security and surveillance solutions—HD & IP CCTV cameras, DVRs, biometric attendance terminals, video door phones, and reliable power supplies with professional installation."
              className="mb-0"
            />

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href="/products#hardware"
                className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-tint px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                View All Hardware
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={stepPrev}
                  disabled={loading || !canSlide}
                  aria-label="Previous security product"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-white text-secondary shadow-2xs transition-all hover:border-primary hover:bg-primary hover:text-white hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={stepNext}
                  disabled={loading || !canSlide}
                  aria-label="Next security product"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-white text-secondary shadow-2xs transition-all hover:border-primary hover:bg-primary hover:text-white hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-border bg-white"
              >
                <div className="aspect-[4/3] w-full animate-pulse bg-surface-alt/70" />
                <div className="space-y-3 p-5">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-surface-alt" />
                  <div className="h-3.5 w-full animate-pulse rounded bg-surface-alt" />
                  <div className="h-3.5 w-2/3 animate-pulse rounded bg-surface-alt" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50/70 p-8 text-center"
          >
            <p className="text-sm font-semibold text-rose-800">{error}</p>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setError(null);
                setReloadKey((k) => k + 1);
              }}
              className="mt-4 cursor-pointer rounded-lg bg-primary px-5 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
            >
              Retry
            </button>
          </div>
        ) : total === 0 ? (
          <div className="rounded-2xl border border-border bg-white p-10 text-center text-sm text-text-muted">
            No active hardware products are published yet.
          </div>
        ) : (
          <div
            onMouseEnter={() => setPausedByInteraction(true)}
            onMouseLeave={() => setPausedByInteraction(false)}
            onFocusCapture={() => setPausedByInteraction(true)}
            onBlurCapture={() => setPausedByInteraction(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="-mx-3 overflow-hidden py-2">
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
                    key={`${product._id || product.id}-${idx}`}
                    style={{ width: `${stepPercent}%` }}
                    className="shrink-0 px-3"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_3px_rgba(27,36,46,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_18px_36px_-18px_rgba(24,112,184,0.28)] focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
                    >
                      {/* Animated top accent hairline */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-primary via-brand-blue-alt to-accent transition-transform duration-300 group-hover:scale-x-100"
                      />

                      {/* Studio image stage */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border/70 bg-gradient-to-b from-surface/50 via-white to-surface/90 p-6">
                        {product.subCategory ? (
                          <span className="absolute top-3.5 left-3.5 z-10 rounded-full border border-border/80 bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-secondary backdrop-blur-xs">
                            {product.subCategory}
                          </span>
                        ) : null}

                        <ProductImage
                          src={product.imageUrl}
                          alt={product.imageAlt || product.name}
                          width={360}
                          height={270}
                          className="h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(27,36,46,0.08)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      </div>

                      {/* Card body */}
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="line-clamp-1 text-[16px] leading-snug font-bold text-secondary transition-colors group-hover:text-primary">
                          {product.name}
                        </h3>

                        {product.summary ? (
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-text-muted">
                            {product.summary}
                          </p>
                        ) : null}

                        <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3.5">
                          <span className="text-xs font-semibold text-primary transition-colors group-hover:text-accent">
                            View Specifications
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-tint text-primary transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-white">
                            <ArrowRightIcon className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
