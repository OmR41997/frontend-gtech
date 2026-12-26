import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { CheckIcon } from "@/components/shared/Icons";
import {
  HARDWARE_CATALOG,
  PRODUCT_DETAILS,
  SOFTWARE_CATALOG,
  getProductBySlug,
} from "@/constants/products";
import { SITE_INFO } from "@/constants/site";

export function generateStaticParams() {
  return PRODUCT_DETAILS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: `Product Not Found | ${SITE_INFO.name}` };

  return {
    title: `${product.name} | ${SITE_INFO.name}`,
    description: product.summary,
  };
}

function ProductDetailSkeleton() {
  return (
    <>
      <section className="bg-brand-navy py-16 sm:py-20">
        <div className="site-container flex flex-col items-center gap-3">
          <div className="h-10 w-72 animate-pulse rounded-lg bg-white/15" />
          <div className="h-4 w-52 animate-pulse rounded bg-white/10" />
        </div>
      </section>
      <section className="bg-white py-16">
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

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const sidebarItems =
    product.category === "software" ? SOFTWARE_CATALOG : HARDWARE_CATALOG;

  return (
    <>
      <PageBanner
        title={product.name}
        breadcrumbs={[
          { label: "Our Products", href: "/products" },
          { label: product.name },
        ]}
      />

      <section className="bg-white py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Main Content */}
            <div className="lg:col-span-9">
              <ScrollReveal variant="up">
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-surface-light p-4 shadow-xs">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={900}
                    height={560}
                    className="mx-auto h-auto max-h-[460px] w-full object-contain"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal variant="up" delay={100} className="mt-8">
                <span className="inline-block bg-brand-blue/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-blue">
                  {product.category === "software"
                    ? "Software Product"
                    : "Hardware Product"}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-neutral-900 sm:text-3xl">
                  {product.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
                  {product.summary}
                </p>

                <h3 className="mt-6 text-lg font-bold text-neutral-900">
                  Key Features
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-neutral-800">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {product.note ? (
                  <div className="mt-6 border-l-4 border-brand-blue bg-surface-light p-4 text-sm text-neutral-700">
                    <strong className="text-neutral-900">Note:</strong>{" "}
                    {product.note}{" "}
                    {product.category === "software" ? (
                      <Link
                        href="/utility"
                        className="font-semibold text-brand-blue hover:underline"
                      >
                        Visit Utility Software page
                      </Link>
                    ) : null}
                  </div>
                ) : null}

                {product.variants?.length ? (
                  <div className="mt-10">
                    <h3 className="mb-4 text-lg font-bold text-neutral-900">
                      Available Models
                    </h3>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {product.variants.map((variant) => (
                        <div
                          key={variant.name}
                          className="border border-neutral-200 bg-surface-light p-5"
                        >
                          <div className="mb-3 flex justify-center bg-white p-3">
                            <Image
                              src={variant.image}
                              alt={variant.name}
                              width={200}
                              height={150}
                              className="h-[130px] w-auto object-contain"
                            />
                          </div>
                          <h4 className="text-sm font-bold text-brand-blue">
                            {variant.name}
                          </h4>
                          <ul className="mt-2 space-y-1 text-xs text-neutral-700">
                            {variant.specs.map((spec) => (
                              <li key={spec}>• {spec}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="mt-8 flex flex-wrap gap-4 border-t border-neutral-200 pt-6">
                  <Link
                    href="/contact"
                    className="rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:text-[13px]"
                  >
                    Enquire / Request Demo
                  </Link>
                  <Link
                    href="/products"
                    className="rounded-full border border-brand-blue/30 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-brand-navy shadow-xs transition-all hover:border-brand-blue hover:bg-brand-blue hover:text-white sm:text-[13px]"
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
                    {product.category === "software"
                      ? "Software Products"
                      : "Hardware Products"}
                  </h3>
                  <ul className="space-y-1 text-sm">
                    {sidebarItems.map((item) => {
                      const active = item.slug === product.slug;
                      return (
                        <li key={item.slug}>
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

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PageShell>
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetailContent params={params} />
      </Suspense>
      <ClientsStrip />
    </PageShell>
  );
}
