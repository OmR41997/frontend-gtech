import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { CareerForm } from "@/features/career/components/CareerForm";
import { JOB_OPENINGS } from "@/constants/pages";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Career With Us | ${SITE_INFO.name}`,
  description:
    "Explore open roles at Gtech It World in web development, software engineering, design, sales, and business development.",
};

export default function CareerPage() {
  return (
    <PageShell>
      <PageBanner
        title="Career With Us"
        breadcrumbs={[{ label: "Career" }]}
      />

      <section className="bg-surface-light py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Application Form */}
            <ScrollReveal variant="left" className="lg:col-span-6">
              <h2 className="border-b-2 border-brand-orange pb-2 text-lg font-bold text-neutral-900">
                Fill out this form and one of our representatives will contact
                you as soon as possible!
              </h2>
              <div className="mt-6">
                <CareerForm />
              </div>
            </ScrollReveal>

            {/* Current Openings */}
            <ScrollReveal variant="right" delay={100} className="lg:col-span-6">
              <h2 className="border-b-2 border-brand-blue pb-2 text-2xl font-bold text-neutral-900">
                Current Openings
              </h2>
              <ul className="mt-6 space-y-4">
                {JOB_OPENINGS.map((job) => (
                  <li
                    key={job.id}
                    className="rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-blue bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
                  >
                    <h3 className="text-base font-bold text-brand-blue">
                      {job.title}
                    </h3>
                    <dl className="mt-2 space-y-1 text-sm text-neutral-700">
                      <div>
                        <dt className="inline font-semibold text-neutral-900">
                          Skills:{" "}
                        </dt>
                        <dd className="inline">{job.communication}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-neutral-900">
                          Experience:{" "}
                        </dt>
                        <dd className="inline">{job.experience}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-neutral-900">
                          Qualification:{" "}
                        </dt>
                        <dd className="inline">{job.qualification}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <ClientsStrip />
    </PageShell>
  );
}
