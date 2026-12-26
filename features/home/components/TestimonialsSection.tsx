"use client";

import { useState } from "react";
import Image from "next/image";
import { TESTIMONIALS, TESTIMONIALS_BG_IMAGE } from "@/constants/home";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function TestimonialsSection() {
  const [highlightedIndex, setHighlightedIndex] = useState(1);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-16 lg:py-20"
    >
      <Image
        src={TESTIMONIALS_BG_IMAGE}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-bottom"
      />
      <div className="absolute inset-0 bg-brand-blue/90" aria-hidden="true" />

      <div className="site-container relative z-10">
        <SectionHeading
          prefix="Clients Testimonial"
          description="Trusted by businesses, educational institutes, and organizations across Chhattisgarh for dependable software and security delivery."
          light
          showDivider={false}
        />

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => {
            const isHighlighted = index === highlightedIndex;
            return (
              <article
                key={item.id}
                className={`flex h-full flex-col items-center bg-white p-7 text-center transition-shadow duration-200 ${
                  isHighlighted
                    ? "shadow-2xl ring-2 ring-brand-orange"
                    : "shadow-lg"
                }`}
              >
                <div className="mb-5 overflow-hidden rounded-full border-4 border-neutral-100 shadow-sm">
                  <Image
                    src={item.avatar}
                    alt={item.author}
                    width={96}
                    height={96}
                    className="h-24 w-24 object-cover"
                  />
                </div>
                <p className="mb-5 text-sm leading-relaxed text-neutral-600">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <h3 className="mt-auto text-base font-bold text-brand-blue">
                  {item.author}
                </h3>
                <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                  {item.role}
                </p>
              </article>
            );
          })}
        </div>

        <div
          className="mt-8 flex justify-center gap-2"
          role="tablist"
          aria-label="Highlight testimonial"
        >
          {TESTIMONIALS.map((item, index) => (
            <button
              key={`dot-${item.id}`}
              type="button"
              role="tab"
              aria-selected={index === highlightedIndex}
              aria-label={`Highlight testimonial ${index + 1}`}
              onClick={() => setHighlightedIndex(index)}
              className={`h-3 w-3 cursor-pointer rounded-full border border-white transition-colors ${
                index === highlightedIndex ? "bg-brand-orange" : "bg-transparent hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
