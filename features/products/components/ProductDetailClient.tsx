"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageBanner } from "@/components/layout/PageBanner";
import { CheckIcon, ExternalLinkIcon } from "@/components/shared/Icons";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { productsService } from "@/features/admin/services/products.service";
import type { ProductRecord } from "@/features/admin/types/admin.types";
import { getApiErrorMessage } from "@/services/api-error";
import { ProductImage } from "./ProductImage";

function ProductDetailSkeleton() {
  return (
    <>
      <section className="bg-brand-navy py-10 sm:py-12 lg:py-14">
        <div className="site-container flex flex-col items-center gap-3">
          <div className="h-10 w-72 animate-pulse rounded-lg bg-white/15" />
          <div className="h-4 w-52 animate-pulse rounded bg-white/10" />
        </div>
      </section>
      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <div className="site-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-9">
            <div className="h-[360px] w-full animate-pulse rounded-2xl bg-slate-100" />
            <div className="h-8 w-64 animate-pulse rounded bg-slate-200" />
            <div className="space-y-2.5">
              <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="h-96 w-full animate-pulse rounded-2xl bg-slate-100" />
          </div>
        </div>
      </section>
    </>
  );
}

export function ProductDetailClient({ slug }: { slug: string }) {
  const [product, setProduct] = useState<ProductRecord | null>(null);
  const [sidebarItems, setSidebarItems] = useState<ProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    productsService
      .getPublic(slug)
      .then(async (fetched) => {
        if (!active) return;
        setProduct(fetched);
        setError(null);
        try {
          const listRes = await productsService.listPublic({
            category: fetched.category,
            limit: 100,
            sortBy: "order",
            orderBy: "asc",
          });
          if (active) {
            setSidebarItems(listRes.data);
          }
        } catch {
          if (active) {
            setSidebarItems([]);
          }
        }
      })
      .catch((err) => {
        if (!active) return;
        setProduct(null);
        setError(getApiErrorMessage(err, "Product not found."));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (error || !product) {
    return (
      <>
        <PageBanner
          title="Product Not Found"
          breadcrumbs={[
            { label: "Our Products", href: "/products" },
            { label: slug },
          ]}
        />
        <section className="bg-white py-16">
          <div className="site-container">
            <div className="mx-auto max-w-lg rounded-xl border border-border bg-surface p-8 text-center">
              <h2 className="text-lg font-bold text-secondary">
                We couldn&apos;t load this product
              </h2>
              <p className="mt-2 text-sm text-text-muted">
                {error || "The product may have been moved or deactivated."}
              </p>
              <Link
                href="/products"
                className="mt-5 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Browse All Products
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const isSoftware = product.category === "software";

  return (
    <>
      <PageBanner
        title={product.name}
        breadcrumbs={[
          { label: "Our Products", href: "/products" },
          { label: product.name },
        ]}
      />

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Main Content */}
            <div className="lg:col-span-9">
              <ScrollReveal variant="up">
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-surface-light p-4 shadow-xs">
                  <ProductImage
                    src={product.imageUrl}
                    alt={product.imageAlt || product.name}
                    width={900}
                    height={560}
                    className="mx-auto h-auto max-h-[460px] w-full object-contain"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal variant="up" delay={100} className="mt-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded px-3 py-1 text-xs font-semibold ${
                      isSoftware
                        ? "bg-accent-tint text-accent"
                        : "bg-primary-tint text-primary"
                    }`}
                  >
                    {isSoftware ? "Software Product" : "Hardware Product"}
                  </span>
                  {product.subCategory ? (
                    <span className="inline-flex items-center rounded border border-border bg-surface px-3 py-1 text-xs font-medium text-text-muted">
                      {product.subCategory}
                    </span>
                  ) : null}
                  {isSoftware && product.version ? (
                    <span className="inline-flex items-center rounded border border-border bg-white px-3 py-1 font-mono text-xs font-semibold text-secondary">
                      v{product.version}
                    </span>
                  ) : null}
                </div>

                <h2 className="mt-3 text-2xl font-bold text-neutral-900 sm:text-3xl">
                  {product.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
                  {product.summary}
                </p>

                {/* Category-Specific Metadata */}
                {isSoftware &&
                ((product.platforms?.length ?? 0) > 0 ||
                  product.downloadUrl ||
                  product.demoUrl) ? (
                  <div className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-surface p-4 text-sm">
                    {product.platforms?.length ? (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-text-muted">
                          Platforms:
                        </span>
                        {product.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="rounded-full border border-border bg-white px-2.5 py-0.5 text-xs font-medium capitalize text-secondary"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {product.demoUrl ? (
                      <a
                        href={product.demoUrl}
                        target={
                          product.demoUrl.startsWith("/") ? undefined : "_blank"
                        }
                        rel={
                          product.demoUrl.startsWith("/")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                      >
                        Live Demo
                        <ExternalLinkIcon className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                    {product.downloadUrl ? (
                      <a
                        href={product.downloadUrl}
                        target={
                          product.downloadUrl.startsWith("/")
                            ? undefined
                            : "_blank"
                        }
                        rel={
                          product.downloadUrl.startsWith("/")
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                      >
                        Download / Utility
                        <ExternalLinkIcon className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                ) : null}

                {!isSoftware && (product.brand || product.warranty) ? (
                  <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-border bg-surface p-4 text-sm sm:grid-cols-2">
                    {product.brand ? (
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                          Brand / Manufacturer
                        </span>
                        <span className="font-semibold text-secondary">
                          {product.brand}
                        </span>
                      </div>
                    ) : null}
                    {product.warranty ? (
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                          Warranty
                        </span>
                        <span className="font-semibold text-secondary">
                          {product.warranty}
                        </span>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {product.features?.length ? (
                  <>
                    <h3 className="mt-6 text-lg font-bold text-neutral-900">
                      Key Features
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-neutral-800">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-tint text-primary">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}

                {isSoftware && product.systemRequirements?.length ? (
                  <div className="mt-6">
                    <h3 className="text-lg font-bold text-neutral-900">
                      System Requirements
                    </h3>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-neutral-700">
                      {product.systemRequirements.map((req) => (
                        <li key={req}>{req}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {product.note ? (
                  <div className="mt-6 rounded-lg border border-border border-l-4 border-l-primary bg-primary-tint/60 p-4 text-sm text-text">
                    <strong className="text-neutral-900">Note:</strong>{" "}
                    {product.note}{" "}
                    {isSoftware ? (
                      <Link
                        href="/utility"
                        className="font-semibold text-brand-blue hover:underline"
                      >
                        Visit Utility Software page
                      </Link>
                    ) : null}
                  </div>
                ) : null}

                {!isSoftware && product.variants?.length ? (
                  <div className="mt-10">
                    <h3 className="mb-4 text-lg font-bold text-neutral-900">
                      Available Models
                    </h3>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {product.variants.map((variant) => (
                        <div key={variant.name} className="card-surface p-5">
                          <div className="mb-3 flex justify-center rounded-xl bg-surface-light p-3">
                            <ProductImage
                              src={variant.imageUrl}
                              alt={variant.name}
                              width={200}
                              height={150}
                              className="h-[130px] w-auto object-contain"
                            />
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-sm font-bold text-brand-blue">
                              {variant.name}
                            </h4>
                            {variant.sku ? (
                              <span className="font-mono text-[10px] font-semibold text-text-muted">
                                SKU: {variant.sku}
                              </span>
                            ) : null}
                          </div>
                          {variant.specs?.length ? (
                            <ul className="mt-2 space-y-1 text-xs text-neutral-700">
                              {variant.specs.map((spec) => (
                                <li key={spec}>• {spec}</li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="mt-8 flex flex-wrap gap-4 border-t border-neutral-200 pt-6">
                  <Link
                    href="/contact"
                    className="rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                  >
                    Enquire / Request Demo
                  </Link>
                  <Link
                    href="/products"
                    className="rounded-md border border-border bg-white px-6 py-2.5 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
                  >
                    All Products
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-20 lg:col-span-3">
              <ScrollReveal variant="up" delay={100}>
                <div className="rounded-2xl border border-slate-200/80 bg-surface-light p-5 shadow-xs">
                  <h3 className="mb-3 border-b-2 border-brand-blue pb-2 text-sm font-bold uppercase tracking-wide text-neutral-900">
                    {isSoftware ? "Software Products" : "Hardware Products"}
                  </h3>
                  <ul className="space-y-1 text-sm">
                    {sidebarItems.map((item) => {
                      const active = item.slug === product.slug;
                      return (
                        <li key={item._id || item.id}>
                          <Link
                            href={`/products/${item.slug}`}
                            className={`block rounded-lg px-3 py-2 transition-colors ${
                              active
                                ? "bg-brand-blue font-semibold text-white"
                                : "text-neutral-700 hover:bg-white hover:text-brand-blue"
                            }`}
                          >
                            {item.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </ScrollReveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
