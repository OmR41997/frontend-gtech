"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { productsService } from "@/features/admin/services/products.service";
import type { ProductRecord } from "@/features/admin/types/admin.types";
import { getApiErrorMessage } from "@/services/api-error";
import { ProductImage } from "./ProductImage";

function CatalogSkeleton({ square }: { square?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-xl border border-border bg-white"
        >
          <div
            className={`${square ? "aspect-square" : "aspect-[650/413]"} w-full animate-pulse bg-surface-alt`}
          />
          <div className="space-y-2.5 p-5">
            <div className="h-4 w-3/4 animate-pulse rounded bg-surface-alt" />
            <div className="h-3 w-full animate-pulse rounded bg-surface-alt" />
            <div className="h-8 w-full animate-pulse rounded bg-surface-alt" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProductsCatalogClient() {
  const [softwareProducts, setSoftwareProducts] = useState<ProductRecord[]>([]);
  const [hardwareProducts, setHardwareProducts] = useState<ProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([
      productsService.listPublic({
        category: "software",
        limit: 100,
        sortBy: "order",
        orderBy: "asc",
      }),
      productsService.listPublic({
        category: "hardware",
        limit: 100,
        sortBy: "order",
        orderBy: "asc",
      }),
    ])
      .then(([softwareRes, hardwareRes]) => {
        if (!active) return;
        setSoftwareProducts(softwareRes.data);
        setHardwareProducts(hardwareRes.data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          getApiErrorMessage(err, "Unable to load products from the server."),
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (error) {
    return (
      <section className="bg-surface py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div
            role="alert"
            className="mx-auto max-w-lg rounded-xl border border-rose-200 bg-rose-50 p-8 text-center"
          >
            <h2 className="text-base font-bold text-rose-900">
              Products Temporarily Unavailable
            </h2>
            <p className="mt-2 text-sm text-rose-800">{error}</p>
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setError(null);
                setReloadKey((k) => k + 1);
              }}
              className="mt-4 cursor-pointer rounded-md bg-primary px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Software Products */}
      <section id="software" className="bg-surface py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <SectionHeading
            title={
              loading
                ? "Software Suites"
                : `Software Suites (${softwareProducts.length})`
            }
            description="Management software tailored for retail, education, hospitality, healthcare, dairy, and trading businesses."
          />

          {loading ? (
            <CatalogSkeleton />
          ) : softwareProducts.length === 0 ? (
            <div className="rounded-xl border border-border bg-white p-8 text-center text-sm text-text-muted">
              No active software products are published yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {softwareProducts.map((product) => (
                <article
                  key={product._id || product.id}
                  className="card-clean card-clean-hover group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[650/413] w-full overflow-hidden border-b border-border bg-white">
                    <ProductImage
                      src={product.imageUrl}
                      alt={product.imageAlt || product.name}
                      width={650}
                      height={413}
                      className="h-full w-full object-cover"
                    />
                    {product.version ? (
                      <span className="absolute top-2.5 right-2.5 rounded-full border border-border bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-secondary shadow-2xs">
                        v{product.version}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      {product.subCategory ? (
                        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-accent">
                          {product.subCategory}
                        </p>
                      ) : null}
                      <h3 className="text-base font-bold text-secondary transition-colors group-hover:text-primary">
                        <Link href={`/products/${product.slug}`}>
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-muted">
                        {product.summary}
                      </p>
                    </div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
                    >
                      View Details
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Hardware Products */}
      <section id="hardware" className="bg-white py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <SectionHeading
            title={
              loading
                ? "Hardware & Security"
                : `Hardware & Security (${hardwareProducts.length})`
            }
            description="Surveillance cameras, DVRs, biometric attendance terminals, power supplies, video door phones, printers, and desktops."
          />

          {loading ? (
            <CatalogSkeleton square />
          ) : hardwareProducts.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-text-muted">
              No active hardware products are published yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {hardwareProducts.map((product) => (
                <article
                  key={product._id || product.id}
                  className="card-clean card-clean-hover group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-square w-full overflow-hidden border-b border-border bg-surface p-5">
                    <ProductImage
                      src={product.imageUrl}
                      alt={product.imageAlt || product.name}
                      width={325}
                      height={325}
                      className="h-full w-full rounded-md object-contain"
                    />
                    {product.brand ? (
                      <span className="absolute top-2.5 right-2.5 rounded-full border border-border bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-secondary shadow-2xs">
                        {product.brand}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col items-center justify-between p-5 text-center">
                    <div>
                      {product.subCategory ? (
                        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                          {product.subCategory}
                        </p>
                      ) : null}
                      <h3 className="text-base font-bold text-secondary">
                        <Link
                          href={`/products/${product.slug}`}
                          className="transition-colors hover:text-primary"
                        >
                          {product.name}
                        </Link>
                      </h3>
                    </div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="mt-2.5 inline-flex items-center justify-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover"
                    >
                      View specifications
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
