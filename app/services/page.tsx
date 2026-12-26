import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { ArrowRightIcon, ServiceIcon } from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SERVICE_DETAILS } from "@/constants/services";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Our Services | ${SITE_INFO.name}`,
  description:
    "Explore web development, custom software, mobile apps, ISP connectivity, Bulk SMS, domain & hosting, and SEO services from Gtech It World.",
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageBanner title="Our Services" breadcrumbs={[{ label: "Services" }]} />

      <section className="bg-surface-silver py-12 lg:py-14">
        <div className="site-container">
          <ScrollReveal variant="up">
            <SectionHeading
              prefix="Our"
              highlight="Services"
              description="End-to-end digital, software, connectivity, and marketing services designed to help businesses grow reliably."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_DETAILS.map((service, index) => (
              <ScrollReveal
                key={service.slug}
                variant="up"
                delay={(index % 3) * 70}
                className="h-full"
              >
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:bg-gradient-to-br hover:from-brand-navy hover:to-brand-blue hover:shadow-xl hover:shadow-brand-navy/20">
                <div>
                  <div
                    className={`transition-colors group-hover:text-white ${
                      index % 2 === 0 ? "text-brand-blue" : "text-brand-orange"
                    }`}
                  >
                    <ServiceIcon iconKey={service.iconKey} className="h-11 w-11" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-neutral-900 transition-colors group-hover:text-white">
                    <Link href={`/services/${service.slug}`}>
                      {service.title} {service.highlight}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 transition-colors group-hover:text-white/95">
                    {service.shortDescription}
                  </p>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue transition-colors group-hover:text-white"
                >
                  Read Details
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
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
