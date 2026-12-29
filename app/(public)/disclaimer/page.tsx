import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Disclaimer | ${SITE_INFO.name}`,
  description: `Website disclaimer for ${SITE_INFO.name}.`,
};

export default function DisclaimerPage() {
  return (
    <PageShell>
      <PageBanner title="Disclaimer" breadcrumbs={[{ label: "Disclaimer" }]} />

      <section className="bg-white py-10 sm:py-12 lg:py-16">
        <ScrollReveal variant="up" className="mx-auto w-full max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-neutral-700 sm:px-6 sm:text-[15px] lg:px-8">
          <p>
            The information presented on this website is published in good faith
            for general informational purposes regarding the software, web,
            connectivity, and security hardware offerings of{" "}
            {SITE_INFO.legalName}.
          </p>
          <p>
            Product specifications, pricing, availability, and hardware models
            may change without prior notice. Please contact our Bilaspur office
            at{" "}
            <a
              href={SITE_INFO.primaryPhoneHref}
              className="font-semibold text-brand-blue hover:underline"
            >
              {SITE_INFO.primaryPhone}
            </a>{" "}
            or{" "}
            <a
              href={`mailto:${SITE_INFO.primaryEmail}`}
              className="font-semibold text-brand-blue hover:underline"
            >
              {SITE_INFO.primaryEmail}
            </a>{" "}
            to confirm current details before placing an order.
          </p>
        </ScrollReveal>
      </section>
    </PageShell>
  );
}
