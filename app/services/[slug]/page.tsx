import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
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

function ServiceDetailSkeleton() {
  return (
    <>
      <section className="bg-brand-navy py-12 sm:py-16">
        <div className="site-container flex flex-col items-center gap-3">
          <div className="h-9 w-72 animate-pulse rounded-lg bg-white/15" />
          <div className="h-4 w-52 animate-pulse rounded bg-white/10" />
        </div>
      </section>
      <section className="bg-white py-10 lg:py-12">
        <div className="site-container space-y-6">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="h-[240px] animate-pulse rounded-2xl bg-slate-100 md:col-span-4" />
            <div className="space-y-3 md:col-span-8">
              <div className="h-7 w-64 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="h-24 w-full animate-pulse rounded-xl bg-slate-100" />
        </div>
      </section>
    </>
  );
}

async function ServiceDetailContent({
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
    <>
      <PageBanner
        title={`${service.title} ${service.highlight}`}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: `${service.title} ${service.highlight}` },
        ]}
      />

      <section className="bg-white py-10 lg:py-12">
        <div className="site-container space-y-8">
          {/* Alternating compact image/copy rows matching official site full-width density */}
          {service.sections.map((section, idx) => {
            const isFirst = idx === 0;
            const reverse = idx % 2 === 1;
            const overflowParagraphs =
              section.paragraphs.length > 2 ? section.paragraphs.slice(2) : [];
            const rowParagraphs =
              overflowParagraphs.length > 0
                ? section.paragraphs.slice(0, 2)
                : section.paragraphs;

            return (
              <div key={section.heading ?? `section-${idx}`} className="space-y-5">
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:gap-8">
                  {section.image ? (
                    <ScrollReveal
                      variant={reverse ? "right" : "left"}
                      delay={50}
                      className={`md:col-span-4 ${
                        reverse ? "md:order-2" : "md:order-1"
                      }`}
                    >
                      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-surface-light p-2.5 shadow-xs">
                        <Image
                          src={section.image}
                          alt={section.imageAlt ?? service.title}
                          width={440}
                          height={360}
                          className="mx-auto h-auto max-h-[280px] w-full object-contain"
                        />
                      </div>
                    </ScrollReveal>
                  ) : null}

                  <ScrollReveal
                    variant={reverse ? "left" : "right"}
                    delay={90}
                    className={`${
                      section.image ? "md:col-span-8" : "md:col-span-12"
                    } ${reverse ? "md:order-1" : "md:order-2"}`}
                  >
                    {isFirst ? (
                      <h2 className="mb-3 text-2xl font-extrabold uppercase tracking-tight text-brand-navy sm:text-3xl">
                        {service.title}{" "}
                        <span className="text-brand-blue">{service.highlight}</span>
                      </h2>
                    ) : section.heading ? (
                      <h3 className="mb-3 text-xl font-extrabold text-brand-navy">
                        {section.heading}
                      </h3>
                    ) : null}

                    <div className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                      {rowParagraphs.map((paragraph, pIdx) => (
                        <p key={pIdx} className="text-left sm:text-justify">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {section.bullets?.length && overflowParagraphs.length === 0 ? (
                      <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-800 sm:grid-cols-2">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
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

                {/* Full-width continuation paragraphs & feature checklist (no narrow blank sidebar) */}
                {overflowParagraphs.length > 0 ? (
                  <ScrollReveal variant="up" className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                    {overflowParagraphs.map((paragraph, oIdx) => (
                      <p key={oIdx} className="text-left sm:text-justify">
                        {paragraph}
                      </p>
                    ))}
                  </ScrollReveal>
                ) : null}

                {section.bullets?.length && overflowParagraphs.length > 0 ? (
                  <ScrollReveal variant="up">
                    <ul className="grid grid-cols-1 gap-2.5 rounded-2xl border border-slate-200/80 bg-surface-light p-5 text-sm text-slate-800 sm:grid-cols-2 lg:grid-cols-3">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </ScrollReveal>
                ) : null}
              </div>
            );
          })}

        </div>
      </section>
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PageShell>
      <Suspense fallback={<ServiceDetailSkeleton />}>
        <ServiceDetailContent params={params} />
      </Suspense>
      <ClientsStrip />
    </PageShell>
  );
}
