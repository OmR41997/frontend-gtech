import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { CheckIcon } from "@/components/shared/Icons";
import { SERVICE_DETAILS, getServiceBySlug } from "@/constants/services";
import { SITE_INFO } from "@/constants/site";

export function generateStaticParams() {
  return SERVICE_DETAILS.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: `Service Not Found | ${SITE_INFO.name}` };

  return {
    title: `${service.title} ${service.highlight} | ${SITE_INFO.name}`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <PageShell>
      <PageBanner
        title={`${service.title} ${service.highlight}`}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: `${service.title} ${service.highlight}` },
        ]}
      />

      <section className="bg-white py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Main Content */}
            <div className="space-y-12 lg:col-span-9">
              <ScrollReveal variant="up">
                <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900 sm:text-3xl">
                  {service.title}{" "}
                  <span className="text-brand-blue">{service.highlight}</span>
                </h2>
                <p className="mt-2 text-sm text-neutral-600 sm:text-base">
                  {service.shortDescription}
                </p>
              </ScrollReveal>

              {service.sections.map((section, idx) => {
                const reverse = idx % 2 === 1;
                return (
                  <div
                    key={section.heading ?? `section-${idx}`}
                    className="grid grid-cols-1 items-center gap-8 md:grid-cols-12"
                  >
                    {section.image ? (
                      <ScrollReveal
                        variant={reverse ? "right" : "left"}
                        delay={60}
                        className={`md:col-span-5 ${
                          reverse ? "md:order-2" : "md:order-1"
                        }`}
                      >
                        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-surface-light p-2 shadow-xs">
                          <Image
                            src={section.image}
                            alt={section.imageAlt ?? service.title}
                            width={520}
                            height={380}
                            className="h-auto w-full object-contain"
                          />
                        </div>
                      </ScrollReveal>
                    ) : null}

                    <ScrollReveal
                      variant={reverse ? "left" : "right"}
                      delay={120}
                      className={`${
                        section.image ? "md:col-span-7" : "md:col-span-12"
                      } ${reverse ? "md:order-1" : "md:order-2"}`}
                    >
                      {section.heading ? (
                        <h3 className="mb-3 text-xl font-bold text-neutral-900">
                          {section.heading}
                        </h3>
                      ) : null}
                      <div className="space-y-3 text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
                        {section.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                      {section.bullets?.length ? (
                        <ul className="mt-4 space-y-2 text-sm text-neutral-800">
                          {section.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                                <CheckIcon className="h-3 w-3" />
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </ScrollReveal>
                  </div>
                );
              })}

              <ScrollReveal
                variant="up"
                className="flex flex-wrap items-center gap-4 border-t border-neutral-200 pt-8"
              >
                <Link
                  href="/contact"
                  className="rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:text-[13px]"
                >
                  Request a Quote
                </Link>
                {service.slug === "bulk-sms" ? (
                  <a
                    href={SITE_INFO.bulkSmsPanelHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-gradient-to-r from-brand-navy to-brand-blue px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:text-[13px]"
                  >
                    Open Bulk SMS Panel
                  </a>
                ) : null}
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-20 lg:col-span-3">
              <ScrollReveal variant="up" delay={100}>
              <div className="rounded-2xl border border-slate-200/80 bg-surface-light p-5 shadow-xs">
                <h3 className="mb-3 border-b-2 border-brand-blue pb-2 text-sm font-bold uppercase tracking-wide text-neutral-900">
                  All Services
                </h3>
                <ul className="space-y-1 text-sm">
                  {SERVICE_DETAILS.map((item) => {
                    const active = item.slug === service.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/services/${item.slug}`}
                          className={`block px-3 py-2 transition-colors ${
                            active
                              ? "bg-brand-blue font-semibold text-white"
                              : "text-neutral-700 hover:bg-white hover:text-brand-blue"
                          }`}
                        >
                          {item.title} {item.highlight}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-br from-brand-navy to-brand-blue p-6 text-white shadow-md">
                <h3 className="text-sm font-bold uppercase tracking-wide">
                  Need Assistance?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/85">
                  Speak directly with our Bilaspur team for custom estimates and
                  live demos.
                </p>
                <a
                  href={SITE_INFO.primaryPhoneHref}
                  className="mt-3 block text-base font-bold text-brand-orange hover:underline"
                >
                  {SITE_INFO.primaryPhone}
                </a>
              </div>
              </ScrollReveal>
            </aside>
          </div>
        </div>
      </section>

      <ClientsStrip />
    </PageShell>
  );
}
