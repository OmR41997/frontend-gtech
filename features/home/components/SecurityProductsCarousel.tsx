"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SECURITY_PRODUCTS } from "@/constants/home";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/shared/Icons";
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
    <section id="security-products" className="bg-surface-muted py-16 lg:py-20">
      <div className="site-container">
        <SectionHeading
          prefix="Our Security"
          highlight="Products"
          description="When your security solutions automatically coordinate, communicate, and share intelligence with each other, you gain faster, more proactive, and smarter threat detection and incident response!"
        />

        <div className="relative">
          <div className="mb-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous security products"
              className="flex h-9 w-9 cursor-pointer items-center justify-center border border-brand-blue bg-white text-brand-blue transition-colors hover:bg-brand-blue hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next security products"
              className="flex h-9 w-9 cursor-pointer items-center justify-center border border-brand-blue bg-white text-brand-blue transition-colors hover:bg-brand-blue hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="group flex h-full flex-col overflow-hidden bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="aspect-square w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={325}
                    height={325}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 items-center justify-center border-b-2 border-brand-blue p-5 text-center">
                  <h3 className="text-base font-bold text-neutral-900">
                    <Link
                      href={product.href}
                      className="transition-colors hover:text-brand-blue"
                    >
                      {product.name}
                    </Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
