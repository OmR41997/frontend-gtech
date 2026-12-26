import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { CheckIcon } from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { INDUSTRIES } from "@/constants/pages";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Industries We Serve | ${SITE_INFO.name}`,
  description:
    "Software, web, and security solutions tailored for Manufacturing, Retail, Education, and Hospitality industries.",
};

export default function IndustriesPage() {
  return (
    <PageShell>
      <PageBanner title="Industries" breadcrumbs={[{ label: "Industries" }]} />

      <section className="bg-white py-16">
        <div className="site-container">
          <ScrollReveal variant="up">
            <SectionHeading
              prefix="Industries"
              highlight="We Serve"
              description="Practical software suites, responsive websites, and security hardware customized for key business sectors."
            />
          </ScrollReveal>

          <div className="space-y-12">
            {INDUSTRIES.map((industry, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <ScrollReveal
                  key={industry.id}
                  variant={reverse ? "right" : "left"}
                  delay={50}
                >
                  <article
                    id={industry.id}
                    className="grid scroll-mt-24 grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200/80 bg-surface-light p-6 shadow-xs transition-shadow hover:shadow-md md:grid-cols-12 md:p-8"
                  >
                  <div
                    className={`md:col-span-5 ${
                      reverse ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <div className="aspect-[16/10] overflow-hidden border border-neutral-200 bg-white">
                      <Image
                        src={industry.image}
                        alt={`${industry.name} IT solutions`}
                        width={600}
                        height={380}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`md:col-span-7 ${
                      reverse ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <h2 className="text-2xl font-bold uppercase tracking-wide text-brand-blue">
                      {industry.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
                      {industry.summary}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-neutral-800">
                      {industry.solutions.map((solution) => (
                        <li key={solution} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="mt-6 inline-block bg-brand-orange px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-orange-hover"
                    >
                      Discuss Your Requirement
                    </Link>
                  </div>
                </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <ClientsStrip />
    </PageShell>
  );
}
