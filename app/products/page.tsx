import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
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
      <PageBanner
        title="Our Products"
        subtitle="Ready-to-deploy business software suites and security hardware lines."
        breadcrumbs={[{ label: "Our Products" }]}
      />

      {/* Software Products */}
      <section id="software" className="bg-surface py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <SectionHeading
            title="Software Suites (16)"
            description="Management software tailored for retail, education, hospitality, healthcare, dairy, and trading businesses."
          />

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SOFTWARE_CATALOG.map((product) => (
              <article
                key={product.slug}
                className="card-clean card-clean-hover group flex h-full flex-col overflow-hidden"
              >
                <div className="aspect-[650/413] w-full overflow-hidden border-b border-border bg-white">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={650}
                    height={413}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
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
        </div>
      </section>

      {/* Hardware Products */}
      <section id="hardware" className="bg-white py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <SectionHeading
            title="Hardware & Security (8)"
            description="Surveillance cameras, DVRs, biometric attendance terminals, power supplies, video door phones, printers, and desktops."
          />

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HARDWARE_CATALOG.map((product) => (
              <article
                key={product.slug}
                className="card-clean card-clean-hover group flex h-full flex-col overflow-hidden"
              >
                <div className="aspect-square w-full overflow-hidden border-b border-border bg-surface p-5">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={325}
                    height={325}
                    className="h-full w-full rounded-md object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center justify-between p-5 text-center">
                  <h3 className="text-base font-bold text-secondary">
                    <Link
                      href={`/products/${product.slug}`}
                      className="transition-colors hover:text-primary"
                    >
                      {product.name}
                    </Link>
                  </h3>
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
        </div>
      </section>
    </PageShell>
  );
}
