"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, QuoteIcon } from "@/components/shared/Icons";
import { StarIcon } from "@/features/admin/components/ui/AdminIcons";
import { testimonialsService } from "@/features/admin/services/testimonials.service";
import type { TestimonialRecord } from "@/features/admin/types/admin.types";

export function LiveTestimonialsList() {
  const [items, setItems] = useState<TestimonialRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    testimonialsService
      .listPublic({ limit: 50, orderBy: "desc" })
      .then((res) => {
        if (active) setItems(res.data);
      })
      .catch(() => {
        // Fallback to empty state gracefully
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!loaded) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="card-clean h-48 animate-pulse bg-white p-6"
          />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="card-clean mx-auto max-w-2xl p-8 text-center sm:p-10">
        <h2 className="text-xl font-bold text-secondary sm:text-2xl">
          Verified Reviews Coming Soon
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-[15px]">
          We only publish confirmed, client-approved testimonials. While we
          collect updated feedback from our customers, feel free to review our
          delivered projects and client list or reach out directly for
          references.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            View Portfolio
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/clients"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-5 py-2.5 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
          >
            Our Clientele
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article
          key={item._id || item.id}
          className="card-clean flex h-full flex-col justify-between p-6"
        >
          <div>
            <div className="mb-4 flex items-center justify-between gap-2">
              <QuoteIcon className="h-7 w-7 text-primary/25" />
              {item.rating ? (
                <div
                  className="inline-flex items-center gap-0.5 text-amber-500"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <StarIcon
                      key={idx}
                      filled={idx < (item.rating ?? 0)}
                      className="h-3.5 w-3.5"
                    />
                  ))}
                </div>
              ) : null}
            </div>
            <blockquote className="text-sm leading-relaxed text-text-muted">
              &ldquo;{item.message}&rdquo;
            </blockquote>
          </div>

          <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
            {item.imageUrl ? (
              <div className="flex h-11 min-w-11 max-w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white px-1.5 py-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-full w-auto max-w-full object-contain"
                />
              </div>
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-sm font-bold text-primary uppercase">
                {item.name.slice(0, 1)}
              </div>
            )}
            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-secondary">{item.name}</h3>
              {item.company ? (
                <p className="truncate text-xs text-text-muted">{item.company}</p>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
