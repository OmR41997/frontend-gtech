import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_INFO.name}`,
  description: `Privacy policy for ${SITE_INFO.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <PageBanner
        title="Privacy Policy"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <ScrollReveal variant="up" className="mx-auto w-full max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-neutral-700 sm:px-6 sm:text-[15px] lg:px-8">
          <p>
            {SITE_INFO.legalName} respects your privacy and is committed to
            protecting personal details shared when inquiring about our
            software, web development, Bulk SMS, hosting, or security hardware
            services.
          </p>
          <div>
            <h2 className="text-lg font-bold text-brand-blue">
              Information We Collect
            </h2>
            <p className="mt-2">
              Contact details you voluntarily provide—such as your name, email
              address, phone number, address, and project message—are used only
              to respond to your inquiry and deliver requested services.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-brand-blue">
              Use & Protection
            </h2>
            <p className="mt-2">
              We do not sell or trade customer contact information to third
              parties. For any privacy-related questions, please email{" "}
              <a
                href={`mailto:${SITE_INFO.primaryEmail}`}
                className="font-semibold text-brand-blue hover:underline"
              >
                {SITE_INFO.primaryEmail}
              </a>
              .
            </p>
          </div>
        </ScrollReveal>
      </section>
    </PageShell>
  );
}
