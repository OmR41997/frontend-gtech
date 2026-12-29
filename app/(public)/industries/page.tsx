import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ArrowRightIcon, CheckIcon } from "@/components/shared/Icons";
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
      <PageBanner
        title="Industries We Serve"
        subtitle="Practical software suites, responsive websites, and security hardware customized for key business sectors."
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="bg-surface py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <div className="space-y-6">
            {INDUSTRIES.map((industry, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={industry.id}
                  id={industry.id}
                  className="card-clean grid scroll-mt-24 grid-cols-1 items-center gap-8 p-6 md:grid-cols-12 md:p-8"
                >
                  <div
                    className={`md:col-span-5 ${
                      reverse ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <div className="aspect-[16/10] overflow-hidden rounded-md border border-border bg-white">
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
                    <h2 className="text-2xl font-bold tracking-tight text-secondary sm:text-3xl">
                      {industry.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-[15px]">
                      {industry.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm text-text">
                      {industry.solutions.map((solution) => (
                        <li key={solution} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-tint text-primary">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                    >
                      Discuss Your Requirement
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
