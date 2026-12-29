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
import { SOFTWARE_PRODUCTS } from "@/constants/home";
import { ArrowRightIcon } from "@/components/shared/Icons";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface ProductMeta {
  category: string;
  description: string;
  icon: IconType;
}

const PRODUCT_META: Record<string, ProductMeta> = {
  trading: {
    category: "Accounting & Inventory",
    description:
      "Financial accounting, stock management, billing, and customizable invoices for traders.",
    icon: BsGraphUpArrow,
  },
  school: {
    category: "Education ERP",
    description:
      "Admissions, fee structures, transport tracking, user rights, and parent communication.",
    icon: BsMortarboard,
  },
  garment: {
    category: "Retail & POS",
    description:
      "Barcode-based billing, tag printing, and showroom accounting for fast retail counters.",
    icon: BsBag,
  },
  hotel: {
    category: "Hospitality",
    description:
      "Room reservations, direct check-ins, inventory automation, and guest invoicing.",
    icon: BsBuilding,
  },
  medical: {
    category: "Pharmacy & Healthcare",
    description:
      "Pharmacy ERP with batch and expiry tracking, party-wise discounts, and CRM.",
    icon: BsCapsule,
  },
  pathology: {
    category: "Diagnostic Lab",
    description:
      "Patient records, printable diagnostic test reports, and compact lab data storage.",
    icon: BsClipboard2Pulse,
  },
};

export function SoftwareProductsSection() {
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SOFTWARE_PRODUCTS.map((product, index) => {
            const meta = PRODUCT_META[product.id];
            const Icon = meta?.icon ?? BsGraphUpArrow;
            return (
              <ScrollReveal
                key={product.id}
                variant="up"
                delay={(index % 3) * 40}
                className="h-full"
              >
                <article className="card-clean card-clean-hover group flex h-full flex-col overflow-hidden">
                  {/* Clean Brand-Matched Header Visual (replaces clashing third-party splash images) */}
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
                      {meta?.category ?? "Software Suite"}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-bold text-secondary transition-colors group-hover:text-primary">
                      <Link href={product.href}>{product.title}</Link>
                    </h3>
                    {meta?.description ? (
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-text-muted">
                        {meta.description}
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
