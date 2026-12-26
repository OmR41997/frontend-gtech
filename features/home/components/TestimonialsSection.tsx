"use client";

import { useState } from "react";
import Image from "next/image";
import { TESTIMONIALS, TESTIMONIALS_BG_IMAGE } from "@/constants/home";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function TestimonialsSection() {
  const [highlightedIndex, setHighlightedIndex] = useState(1);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-20 lg:py-24"
    >
      <Image
        src={TESTIMONIALS_BG_IMAGE}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-bottom"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-brand-navy/93 via-brand-blue/90 to-brand-blue-deep/93"
        aria-hidden="true"
      />
      <div className="bg-brand-grid absolute inset-0 opacity-45" aria-hidden="true" />

      <div className="site-container relative z-10">
        <ScrollReveal variant="up">
          <SectionHeading
            prefix="Clients"
            highlight="Testimonial"
            description="Trusted by businesses, educational institutes, and organizations across Chhattisgarh for dependable software and security delivery."
            light
            showDivider={false}
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => {
            const isHighlighted = index === highlightedIndex;
            const spanLastOnTablet =
              index === 2
                ? "md:col-span-2 md:mx-auto md:w-full md:max-w-md lg:col-span-1 lg:max-w-none"
                : "";
            return (
              <ScrollReveal
                key={item.id}
                variant="up"
                delay={index * 80}
                className={`h-full ${spanLastOnTablet}`}
              >
                <article
                  onClick={() => setHighlightedIndex(index)}
                className={`relative flex h-full cursor-pointer flex-col items-center rounded-2xl border bg-white p-8 text-center transition-all duration-300 ${
                  isHighlighted
                    ? "border-brand-orange shadow-2xl ring-2 ring-brand-orange/70"
                    : "border-white/20 shadow-lg hover:border-brand-orange/50 hover:shadow-xl"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-4 font-serif text-6xl leading-none text-brand-blue/10"
                >
                  &ldquo;
                </span>

                <div
                  className={`mb-5 overflow-hidden rounded-full p-1 transition-colors ${
                    isHighlighted
                      ? "bg-gradient-to-tr from-brand-orange to-brand-blue"
                      : "bg-slate-200"
                  }`}
                >
                  <Image
                    src={item.avatar}
                    alt={item.author}
                    width={96}
                    height={96}
                    className="h-20 w-20 rounded-full border-2 border-white object-cover"
                  />
                </div>

                <p className="mb-6 text-sm leading-relaxed text-slate-600">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="mt-auto border-t border-slate-100 pt-4 w-full">
                  <h3 className="text-[15.5px] font-extrabold text-brand-navy">
                    {item.author}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                    {item.role}
                  </p>
                </div>
              </article>
              </ScrollReveal>
            );
          })}
        </div>

        <div
          className="mt-9 flex justify-center gap-2"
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
              className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                index === highlightedIndex
                  ? "w-8 bg-brand-orange"
                  : "w-2.5 bg-white/45 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
