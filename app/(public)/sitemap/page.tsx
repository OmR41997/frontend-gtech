import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { HARDWARE_CATALOG, SOFTWARE_CATALOG } from "@/constants/products";
import { SERVICE_DETAILS } from "@/constants/services";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Sitemap | ${SITE_INFO.name}`,
  description: `Complete directory of pages, services, and products on ${SITE_INFO.name}.`,
};

const CORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Our Clientele", href: "/clients" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
  { label: "Download Utility Software", href: "/utility" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function SitemapPage() {
  return (
    <PageShell>
      <PageBanner title="Sitemap" breadcrumbs={[{ label: "Sitemap" }]} />

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <ScrollReveal variant="up" className="site-container">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h2 className="mb-3 border-b-2 border-brand-blue pb-2 text-base font-bold uppercase text-neutral-900">
                Main Pages
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                {CORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-brand-orange">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-3 border-b-2 border-brand-blue pb-2 text-base font-bold uppercase text-neutral-900">
                Services
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>
                  <Link href="/services" className="font-semibold hover:text-brand-orange">
                    All Services
                  </Link>
                </li>
                {SERVICE_DETAILS.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-brand-orange"
                    >
                      {service.title} {service.highlight}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-3 border-b-2 border-brand-blue pb-2 text-base font-bold uppercase text-neutral-900">
                Software Products
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                {SOFTWARE_CATALOG.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-brand-orange"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-3 border-b-2 border-brand-blue pb-2 text-base font-bold uppercase text-neutral-900">
                Hardware Products
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                {HARDWARE_CATALOG.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-brand-orange"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </PageShell>
  );
}
