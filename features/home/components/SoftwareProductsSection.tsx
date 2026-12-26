import Image from "next/image";
import Link from "next/link";
import { SOFTWARE_PRODUCTS } from "@/constants/home";
import { ArrowRightIcon } from "@/components/shared/Icons";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function SoftwareProductsSection() {
  return (
    <section
      id="software-products"
      className="bg-surface-dots bg-surface-light py-20 lg:py-24"
    >
      <div className="site-container">
        <ScrollReveal variant="up">
          <SectionHeading
            prefix="Our"
            highlight="Products"
            description="Ready-to-deploy management software built to streamline billing, inventory, academic administration, hospitality, and healthcare workflows."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SOFTWARE_PRODUCTS.map((product, index) => (
            <ScrollReveal
              key={product.id}
              variant="up"
              delay={(index % 3) * 70}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-blue/30 hover:shadow-xl hover:shadow-brand-navy/12">
              <div className="relative aspect-[650/413] w-full overflow-hidden bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={650}
                  height={413}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <h3 className="text-lg font-extrabold text-brand-navy">
                  <Link
                    href={product.href}
                    className="transition-colors hover:text-brand-blue"
                  >
                    {product.title}
                  </Link>
                </h3>
                <Link
                  href={product.href}
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-navy to-brand-blue px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-all hover:from-brand-orange hover:to-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:text-[13px]"
                >
                  Get it Now
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
