import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { CareerForm } from "@/features/career/components/CareerForm";
import { PhoneIcon } from "@/components/shared/Icons";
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

      <section className="bg-surface-light py-16 lg:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Application Form Card */}
            <ScrollReveal variant="left" className="lg:col-span-6">
              <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="border-b-2 border-brand-orange pb-3 text-xl font-extrabold text-brand-navy">
                  Apply Online
                </h2>
                <p className="mt-3 text-sm text-slate-600">
                  Fill out this form and one of our representatives will contact
                  you as soon as possible!
                </p>

                <div className="mt-5 flex-1">
                  <CareerForm />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-surface-light px-4 py-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-2 font-semibold text-brand-navy">
                    <PhoneIcon className="h-3.5 w-3.5 text-brand-blue" />
                    <a
                      href={SITE_INFO.primaryPhoneHref}
                      className="hover:text-brand-blue"
                    >
                      {SITE_INFO.primaryPhone}
                    </a>
                  </span>
                  <a
                    href={`mailto:${SITE_INFO.primaryEmail}`}
                    className="font-semibold text-brand-blue hover:underline"
                  >
                    {SITE_INFO.primaryEmail}
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Current Openings Balanced 2-Column Grid */}
            <ScrollReveal
              variant="right"
              delay={100}
              className="lg:col-span-6"
            >
              <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="border-b-2 border-brand-blue pb-3 text-xl font-extrabold text-brand-navy">
                  Current Openings
                </h2>
                <p className="mt-3 text-sm text-slate-600">
                  Explore open roles across engineering, design, and business
                  development at our Bilaspur office.
                </p>

                <ul className="mt-5 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                  {JOB_OPENINGS.map((job) => (
                    <li
                      key={job.id}
                      className="flex h-full flex-col rounded-xl border border-slate-200/80 border-l-4 border-l-brand-blue bg-surface-light/70 p-4 transition-all duration-200 hover:border-brand-blue/40 hover:bg-white hover:shadow-md"
                    >
                      <h3 className="text-[15px] font-extrabold text-brand-blue">
                        {job.title}
                      </h3>
                      <dl className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700">
                        <div>
                          <dt className="font-bold text-brand-navy">Skills:</dt>
                          <dd>{job.communication}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-brand-navy">
                            Experience:{" "}
                          </dt>
                          <dd className="inline">{job.experience}</dd>
                        </div>
                        <div>
                          <dt className="inline font-bold text-brand-navy">
                            Qualification:{" "}
                          </dt>
                          <dd className="inline">{job.qualification}</dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <ClientsStrip />
    </PageShell>
  );
}
