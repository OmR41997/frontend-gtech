import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ArrowRightIcon } from "@/components/shared/Icons";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Client Testimonials | ${SITE_INFO.name}`,
  description: `Learn about client work and partnerships delivered by ${SITE_INFO.name}.`,
};

export default function TestimonialsPage() {
  return (
    <PageShell>
      <PageBanner
        title="Client Testimonials"
        subtitle="Verified client reviews will be published here once approved by our customers."
        breadcrumbs={[{ label: "Testimonials" }]}
      />

      <section className="bg-surface py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <div className="card-clean mx-auto max-w-2xl p-8 text-center sm:p-10">
            <h2 className="text-xl font-bold text-secondary sm:text-2xl">
              Verified Reviews Coming Soon
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-[15px]">
              We only publish confirmed, client-approved testimonials. While we
              collect updated feedback from our customers, feel free to review
              our delivered projects and client list or reach out directly for
              references.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                View Portfolio
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/clients"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-5 py-2.5 text-sm font-semibold text-secondary transition-colors hover:border-primary hover:text-primary"
              >
                Our Clientele
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
