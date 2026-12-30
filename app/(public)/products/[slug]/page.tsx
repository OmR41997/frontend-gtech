import { Suspense } from "react";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PRODUCT_DETAILS, getProductBySlug } from "@/constants/products";
import { SITE_INFO } from "@/constants/site";
import { ProductDetailClient } from "@/features/products/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCT_DETAILS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const known = getProductBySlug(slug);
  if (known) {
    return {
      title: `${known.name} | ${SITE_INFO.name}`,
      description: known.summary,
    };
  }
  const readable = slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    title: `${readable} | ${SITE_INFO.name}`,
    description: `View specifications and features for ${readable} from ${SITE_INFO.name}.`,
  };
}

function ProductDetailFallback() {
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
          </div>
          <div className="lg:col-span-3">
            <div className="h-96 w-full animate-pulse rounded-2xl bg-slate-100" />
          </div>
        </div>
      </section>
    </>
  );
}

async function ProductDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailClient slug={slug} />;
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PageShell>
      <Suspense fallback={<ProductDetailFallback />}>
        <ProductDetailLoader params={params} />
      </Suspense>
    </PageShell>
  );
}
