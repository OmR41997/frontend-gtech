"use client";

import { useCallback, useEffect, useState } from "react";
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

/**
 * Non-cloning responsive hardware carousel backed by GET /products?category=hardware.
 * Displays featured hardware products when any are marked featured; otherwise shows all active hardware.
 */
export function SecurityProductsCarousel() {
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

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
        setProducts(featured.length > 0 ? featured : res.data);
        setStartIndex(0);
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
    function updateVisibleCount() {
      if (window.innerWidth >= 1024) setVisibleCount(4);
      else if (window.innerWidth >= 640) setVisibleCount(2);
      else setVisibleCount(1);
    }

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount, { passive: true });
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const total = products.length;
  const effectiveVisible = Math.min(visibleCount, Math.max(1, total));
  const maxIndex = Math.max(0, total - effectiveVisible);
  const clampedIndex = Math.min(startIndex, maxIndex);

  const handlePrev = useCallback(() => {
    setStartIndex((prev) => Math.max(0, Math.min(prev, maxIndex) - 1));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setStartIndex((prev) => {
      const current = Math.min(prev, maxIndex);
      return current >= maxIndex ? 0 : current + 1;
    });
  }, [maxIndex]);

  const stepPercent = total > 0 ? 100 / total : 100;

  return (
    <section
      id="security-products"
      className="bg-white py-10 sm:py-12 lg:py-16"
    >
      <div className="site-container">
        <ScrollReveal variant="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="15+ Years of Trust · Homes, Offices & Institutions"
              title="Next-Gen CCTV & Smart Security Products"
              description="Complete security and surveillance solutions—HD & IP CCTV cameras, DVRs, biometric attendance terminals, video door phones, and reliable power supplies with professional installation."
            />

            <div className="mb-10 flex flex-wrap items-center gap-3 lg:mb-12">
              <Link
                href="/products#hardware"
                className="mr-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
              >
                View All Hardware
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={handlePrev}
                disabled={loading || total <= effectiveVisible || clampedIndex === 0}
                aria-label="Previous security products"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-border bg-white text-secondary transition-colors hover:border-primary hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={loading || total <= effectiveVisible}
                aria-label="Next security products"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-border bg-white text-secondary transition-colors hover:border-primary hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-border bg-white"
              >
                <div className="aspect-square w-full animate-pulse bg-surface-alt" />
                <div className="space-y-2 p-5">
                  <div className="mx-auto h-4 w-2/3 animate-pulse rounded bg-surface-alt" />
                  <div className="mx-auto h-3 w-1/2 animate-pulse rounded bg-surface-alt" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-xl border border-rose-200 bg-rose-50/70 p-6 text-center"
          >
            <p className="text-sm font-semibold text-rose-800">{error}</p>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setError(null);
                setReloadKey((k) => k + 1);
              }}
              className="mt-3 cursor-pointer rounded-md bg-primary px-4 py-1.5 text-xs font-semibold text-white hover:bg-primary-hover"
            >
              Retry
            </button>
          </div>
        ) : total === 0 ? (
          <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-text-muted">
            No active hardware products are published yet.
          </div>
        ) : (
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${(total / effectiveVisible) * 100}%`,
                transform: `translate3d(-${clampedIndex * stepPercent}%, 0, 0)`,
              }}
            >
              {products.map((product) => (
                <div
                  key={product._id || product.id}
                  style={{ width: `${stepPercent}%` }}
                  className="shrink-0 px-2.5"
                >
                  <article className="card-clean card-clean-hover group flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-square w-full overflow-hidden border-b border-border bg-surface p-5">
                      <ProductImage
                        src={product.imageUrl}
                        alt={product.imageAlt || product.name}
                        width={325}
                        height={325}
                        className="h-full w-full rounded-md object-contain"
                      />
                    </div>
                    <div className="flex flex-1 flex-col items-center justify-between p-5 text-center">
                      <h3 className="text-base font-bold text-secondary">
                        <Link
                          href={`/products/${product.slug}`}
                          className="transition-colors hover:text-primary"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors group-hover:text-accent"
                      >
                        View Specifications
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
