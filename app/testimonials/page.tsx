import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { TestimonialsSection } from "@/features/home/components/TestimonialsSection";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Testimonials | ${SITE_INFO.name}`,
  description:
    "Hear how retail, education, and enterprise clients partner with Gtech It World for reliable IT and security solutions.",
};

export default function TestimonialsPage() {
  return (
    <PageShell>
      <PageBanner
        title="Testimonials"
        breadcrumbs={[{ label: "Testimonials" }]}
      />
      <TestimonialsSection />

      <section className="bg-surface-light py-14 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
            Ready to Work <span className="text-brand-blue">With Us?</span>
          </h2>
          <p className="mt-3 text-sm text-neutral-600 sm:text-base">
            Get in touch with our Bilaspur team to schedule a live demo or
            discuss your website, software, or security requirements.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-brand-orange px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-orange-hover"
            >
              Contact Us
            </Link>
            <Link
              href="/portfolio"
              className="border border-brand-blue px-6 py-3 text-sm font-semibold uppercase tracking-wide text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      <ClientsStrip />
    </PageShell>
  );
}
