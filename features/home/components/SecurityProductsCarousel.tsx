"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SECURITY_PRODUCTS } from "@/constants/home";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

/**
 * Non-cloning responsive hardware carousel.
 * Renders only the 6 unique SECURITY_PRODUCTS items to avoid duplicate DOM text.
 */
export function SecurityProductsCarousel() {
  const total = SECURITY_PRODUCTS.length;
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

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

  const maxIndex = Math.max(0, total - visibleCount);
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

  const stepPercent = 100 / total;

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
                disabled={clampedIndex === 0}
                aria-label="Previous security products"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-border bg-white text-secondary transition-colors hover:border-primary hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next security products"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-border bg-white text-secondary transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: `${(total / visibleCount) * 100}%`,
              transform: `translate3d(-${clampedIndex * stepPercent}%, 0, 0)`,
            }}
          >
            {SECURITY_PRODUCTS.map((product) => (
              <div
                key={product.id}
                style={{ width: `${stepPercent}%` }}
                className="shrink-0 px-2.5"
              >
                <article className="card-clean card-clean-hover group flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-square w-full overflow-hidden border-b border-border bg-surface p-5">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={325}
                      height={325}
                      className="h-full w-full rounded-md object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-center justify-between p-5 text-center">
                    <h3 className="text-base font-bold text-secondary">
                      <Link
                        href={product.href}
                        className="transition-colors hover:text-primary"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <Link
                      href={product.href}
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
      </div>
    </section>
  );
}
