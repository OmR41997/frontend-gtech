"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BsBag,
  BsBuilding,
  BsCapsule,
  BsClipboard2Pulse,
  BsGraphUpArrow,
  BsMortarboard,
} from "react-icons/bs";
import type { IconType } from "react-icons";
import { productsService } from "@/features/admin/services/products.service";
import type { ProductRecord } from "@/features/admin/types/admin.types";
import { getApiErrorMessage } from "@/services/api-error";
import { ArrowRightIcon } from "@/components/shared/Icons";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const SLUG_ICON_MAP: Record<string, IconType> = {
  "speed-plus": BsGraphUpArrow,
  "i-genius": BsMortarboard,
  "garment-store": BsBag,
  "hotel-restaurant": BsBuilding,
  miracle: BsCapsule,
  "pathology-management": BsClipboard2Pulse,
};

export function SoftwareProductsSection() {
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    productsService
      .listPublic({
        category: "software",
        limit: 24,
        sortBy: "order",
        orderBy: "asc",
      })
      .then((res) => {
        if (!active) return;
        const featured = res.data.filter((item) => item.isFeatured);
        const list = featured.length > 0 ? featured : res.data;
        setProducts(list.slice(0, 6));
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          getApiErrorMessage(err, "Unable to load software products."),
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  return (
    <section
      id="software-products"
      className="bg-surface py-10 sm:py-12 lg:py-16"
    >
      <div className="site-container">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
          <SectionHeading
            eyebrow="Software Products"
            title="Business Management Software"
            description="Dependable desktop and web management suites tailored for everyday business operations."
            className="mb-0"
          />

          <Link
            href="/products#software"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            View All Software
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-border bg-white"
              >
                <div className="h-32 w-full animate-pulse bg-surface-alt" />
                <div className="space-y-2 p-5">
                  <div className="h-4 w-2/3 animate-pulse rounded bg-surface-alt" />
                  <div className="h-3 w-full animate-pulse rounded bg-surface-alt" />
                  <div className="h-3 w-1/3 animate-pulse rounded bg-surface-alt" />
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
        ) : products.length === 0 ? (
          <div className="rounded-xl border border-border bg-white p-8 text-center text-sm text-text-muted">
            No active software products are published yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => {
              const Icon = SLUG_ICON_MAP[product.slug] ?? BsGraphUpArrow;
              return (
                <ScrollReveal
                  key={product._id || product.id}
                  variant="up"
                  delay={(index % 3) * 40}
                  className="h-full"
                >
                  <article className="card-clean card-clean-hover group flex h-full flex-col overflow-hidden">
                    <div className="relative flex h-32 items-center justify-between overflow-hidden border-b border-border bg-gradient-to-br from-primary-tint via-[#f4f8fc] to-surface px-6">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-6 -bottom-8 h-28 w-28 rounded-full border border-primary/15 bg-primary/[0.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 h-[3px] w-14 bg-accent transition-all duration-300 group-hover:w-24"
                      />
                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/15 bg-white text-primary shadow-2xs transition-colors duration-200 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="relative z-10 rounded-full border border-border bg-white/90 px-3 py-1 text-[11px] font-medium text-text-muted">
                        {product.subCategory ?? "Software Suite"}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-base font-bold text-secondary transition-colors group-hover:text-primary">
                        <Link href={`/products/${product.slug}`}>
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-text-muted">
                        {product.summary}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-primary transition-colors group-hover:text-primary-hover"
                      >
                        View details
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
