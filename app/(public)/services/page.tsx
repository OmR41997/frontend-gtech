import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ArrowRightIcon, ServiceIcon } from "@/components/shared/Icons";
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
      <PageBanner
        title="Our Services"
        subtitle="Web, software, mobile app, connectivity, Bulk SMS, hosting, and SEO services for growing businesses."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="bg-surface py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_DETAILS.map((service) => (
              <article
                key={service.slug}
                className="card-clean card-clean-hover group flex h-full flex-col p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-tint text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                  <ServiceIcon iconKey={service.iconKey} className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-lg font-bold text-secondary transition-colors group-hover:text-primary">
                  <Link href={`/services/${service.slug}`}>
                    {service.title} {service.highlight}
                  </Link>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                  {service.shortDescription}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary transition-colors group-hover:text-primary-hover"
                >
                  Read details
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
