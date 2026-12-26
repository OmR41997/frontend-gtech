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
              className="rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:text-[13px]"
            >
              Contact Us
            </Link>
            <Link
              href="/portfolio"
              className="rounded-full border border-brand-blue/30 bg-white px-7 py-3 text-xs font-bold uppercase tracking-wider text-brand-navy shadow-xs transition-all hover:border-brand-blue hover:bg-brand-blue hover:text-white sm:text-[13px]"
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
