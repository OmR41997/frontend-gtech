import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { LiveTestimonialsList } from "@/features/testimonials/components/LiveTestimonialsList";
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
          <LiveTestimonialsList />
        </div>
      </section>
    </PageShell>
  );
}
