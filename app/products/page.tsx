import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { ArrowRightIcon } from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { HARDWARE_CATALOG, SOFTWARE_CATALOG } from "@/constants/products";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Our Products | ${SITE_INFO.name}`,
  description:
    "Browse 16 ready-to-deploy business software suites and 8 security & IT hardware products from Gtech It World.",
};

export default function ProductsPage() {
  return (
    <PageShell>
      <PageBanner title="Our Products" breadcrumbs={[{ label: "Our Products" }]} />

      {/* Software Products */}
      <section id="software" className="bg-surface-light py-16">
        <div className="site-container">
          <ScrollReveal variant="up">
            <SectionHeading
              prefix="Software"
              highlight="Products"
              description="Complete industry-ready management software tailored for retail, education, hospitality, healthcare, dairy, and trading businesses."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SOFTWARE_CATALOG.map((product, index) => (
              <ScrollReveal
                key={product.slug}
                variant="up"
                delay={(index % 4) * 55}
                className="h-full"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-navy/10">
                <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={650}
                    height={413}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-base font-bold text-neutral-900">
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:text-brand-blue"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-600">
                      {product.summary}
                    </p>
                  </div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 bg-brand-blue px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-orange"
                  >
                    View Details
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hardware Products */}
      <section id="hardware" className="bg-surface-muted py-16">
        <div className="site-container">
          <ScrollReveal variant="up">
            <SectionHeading
              prefix="Hardware & Security"
              highlight="Products"
              description="Surveillance cameras, DVRs, biometric attendance terminals, power supplies, video door phones, printers, and desktops."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HARDWARE_CATALOG.map((product, index) => (
              <ScrollReveal
                key={product.slug}
                variant="up"
                delay={(index % 4) * 55}
                className="h-full"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-navy/10">
                <div className="aspect-square w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={325}
                    height={325}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between border-b-2 border-brand-blue p-5 text-center">
                  <h3 className="text-base font-bold text-neutral-900">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-brand-blue"
                    >
                      {product.name}
                    </Link>
                  </h3>
                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-3 inline-flex items-center justify-center gap-1 text-xs font-semibold text-brand-blue hover:text-brand-orange"
                  >
                    View Specifications
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ClientsStrip />
    </PageShell>
  );
}
