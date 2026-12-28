import Image from "next/image";
import Link from "next/link";
import { SOFTWARE_PRODUCTS } from "@/constants/home";
import { ArrowRightIcon } from "@/components/shared/Icons";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const PRODUCT_DETAILS_META: Record<string, { tag: string; desc: string }> = {
  trading: {
    tag: "Accounting & Stock",
    desc: "Complete financial accounting with stock management, billing, replacements, customizable invoices, and reporting for traders.",
  },
  school: {
    tag: "Education",
    desc: "Admissions, flexible fee structures, transport tracking, user rights, and parent communication tools.",
  },
  garment: {
    tag: "Retail & POS",
    desc: "Barcode-based billing, tag printing, and showroom accounting built for fast retail counters.",
  },
  hotel: {
    tag: "Hospitality",
    desc: "Room reservations, direct check-ins, inventory automation, and flexible guest invoicing.",
  },
  medical: {
    tag: "Healthcare",
    desc: "Pharmacy ERP with batch and expiry tracking, party-wise discounts, and integrated CRM.",
  },
  pathology: {
    tag: "Diagnostic Lab",
    desc: "Patient records, printable diagnostic test reports, and compact secure lab data storage.",
  },
};

export function SoftwareProductsSection() {
  const [featured, ...rest] = SOFTWARE_PRODUCTS;
  const featuredMeta = PRODUCT_DETAILS_META[featured.id];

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
            description="Proven desktop and web management suites built for retail, education, healthcare, hospitality, dairy, and trading businesses."
            className="mb-0"
          />

          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            Browse All Software &amp; Hardware
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* Asymmetric Featured Product Card */}
        <ScrollReveal variant="up">
          <article className="card-clean card-clean-hover group mb-5 grid grid-cols-1 overflow-hidden lg:grid-cols-12">
            <div className="relative aspect-[650/413] w-full overflow-hidden border-b border-border bg-white lg:col-span-6 lg:border-b-0 lg:border-r">
              <Image
                src={featured.image}
                alt={featured.title}
                width={650}
                height={413}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
              <span className="mb-3 inline-flex w-fit items-center rounded bg-primary-tint px-2.5 py-1 text-xs font-semibold text-primary">
                Featured · {featuredMeta?.tag ?? "Software"}
              </span>
              <h3 className="text-2xl font-bold text-secondary transition-colors group-hover:text-primary">
                <Link href={featured.href}>{featured.title}</Link>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-[15px]">
                {featuredMeta?.desc}
              </p>
              <div className="mt-6">
                <Link
                  href={featured.href}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  View Product Details
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        </ScrollReveal>

        {/* Supporting Compact Product List Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((product, index) => {
            const meta = PRODUCT_DETAILS_META[product.id];
            return (
              <ScrollReveal
                key={product.id}
                variant="up"
                delay={(index % 3) * 50}
                className="h-full"
              >
                <article className="card-clean card-clean-hover group flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[650/413] w-full overflow-hidden border-b border-border bg-white">
                    <Image
                      src={product.image}
                      alt={product.title}
                      width={650}
                      height={413}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    {meta?.tag ? (
                      <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
                        {meta.tag}
                      </span>
                    ) : null}
                    <h3 className="text-base font-bold text-secondary transition-colors group-hover:text-primary">
                      <Link href={product.href}>{product.title}</Link>
                    </h3>
                    {meta?.desc ? (
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">
                        {meta.desc}
                      </p>
                    ) : null}
                    <Link
                      href={product.href}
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
      </div>
    </section>
  );
}
