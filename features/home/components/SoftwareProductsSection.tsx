import Image from "next/image";
import Link from "next/link";
import { SOFTWARE_PRODUCTS } from "@/constants/home";
import { DoubleAngleRightIcon } from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function SoftwareProductsSection() {
  return (
    <section id="software-products" className="bg-surface-light py-16 lg:py-20">
      <div className="site-container">
        <SectionHeading
          prefix="Our"
          highlight="Products"
          description="Ready-to-deploy management software built to streamline billing, inventory, academic administration, hospitality, and healthcare workflows."
        />

        <div className="grid grid-cols-1 items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SOFTWARE_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group flex h-full flex-col overflow-hidden border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-[650/413] w-full overflow-hidden bg-neutral-100">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={650}
                  height={413}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <h3 className="text-lg font-bold text-neutral-900">
                  <Link
                    href={product.href}
                    className="transition-colors hover:text-brand-blue"
                  >
                    {product.title}
                  </Link>
                </h3>
                <Link
                  href={product.href}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                >
                  Get it Now
                  <DoubleAngleRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
