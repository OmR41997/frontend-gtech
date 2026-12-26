"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SECURITY_PRODUCTS } from "@/constants/home";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";

const DESKTOP_VISIBLE = 4;

export function SecurityProductsCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const total = SECURITY_PRODUCTS.length;

  function handlePrev() {
    setStartIndex((prev) => (prev - 1 + total) % total);
  }

  function handleNext() {
    setStartIndex((prev) => (prev + 1) % total);
  }

  const visibleProducts = Array.from({ length: DESKTOP_VISIBLE }, (_, offset) => {
    return SECURITY_PRODUCTS[(startIndex + offset) % total];
  });

  return (
    <section
      id="security-products"
      className="bg-gradient-to-b from-surface-muted/70 via-surface-light to-white py-20 lg:py-24"
    >
      <div className="site-container">
        <SectionHeading
          prefix="Our Security"
          highlight="Products"
          description="When your security solutions automatically coordinate, communicate, and share intelligence, you gain faster, smarter threat detection and response!"
        />

        <div className="relative">
          <div className="mb-5 flex items-center justify-between gap-4">
            <Link
              href="/products#hardware"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue transition-colors hover:text-brand-orange"
            >
              View All Hardware
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous security products"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-brand-blue/25 bg-white text-brand-navy shadow-xs transition-all hover:border-brand-blue hover:bg-brand-blue hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next security products"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-brand-blue/25 bg-white text-brand-navy shadow-xs transition-all hover:border-brand-blue hover:bg-brand-blue hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-navy/10"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-slate-50 p-3">
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-brand-navy/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    Hardware
                  </span>
                  <div className="h-full w-full overflow-hidden rounded-xl bg-white">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={325}
                      height={325}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="relative flex flex-1 flex-col items-center justify-center border-t border-slate-100 p-5 text-center">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[3px] origin-center scale-x-0 bg-gradient-to-r from-brand-blue to-brand-orange transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <h3 className="text-base font-extrabold text-brand-navy">
                    <Link
                      href={product.href}
                      className="transition-colors hover:text-brand-blue"
                    >
                      {product.name}
                    </Link>
                  </h3>
                  <Link
                    href={product.href}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-blue transition-colors group-hover:text-brand-orange"
                  >
                    View Specs
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
