import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { CONTACT_MAP_EMBED_URL } from "@/constants/pages";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Contact Us | ${SITE_INFO.name}`,
  description: `Contact ${SITE_INFO.name} in Bilaspur for software development, websites, Bulk SMS, and CCTV security systems.`,
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageBanner title="Contact Us" breadcrumbs={[{ label: "Contact Us" }]} />

      {/* Google Map */}
      <div className="w-full bg-neutral-200">
        <iframe
          title="Gtech It World location map"
          src={CONTACT_MAP_EMBED_URL}
          className="h-[310px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {/* Contact Info & Form */}
      <section className="bg-surface-light py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="border-b-2 border-brand-blue pb-2 text-2xl font-bold text-neutral-900">
                Contact Info
              </h2>
              <ul className="mt-6 space-y-4">
                <li className="rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-blue bg-white p-5 shadow-xs">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-brand-blue">
                    Address
                  </h3>
                  <p className="mt-1 text-sm text-neutral-700">
                    {SITE_INFO.address}
                  </p>
                </li>
                <li className="rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-orange bg-white p-5 shadow-xs">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-brand-orange">
                    Mobile
                  </h3>
                  <p className="mt-1 text-sm text-neutral-700">
                    <a
                      href={SITE_INFO.primaryPhoneHref}
                      className="hover:text-brand-blue hover:underline"
                    >
                      {SITE_INFO.phones}
                    </a>
                  </p>
                </li>
                <li className="rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-blue bg-white p-5 shadow-xs">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-brand-blue">
                    Email
                  </h3>
                  <p className="mt-1 text-sm text-neutral-700">
                    <a
                      href={`mailto:${SITE_INFO.primaryEmail}`}
                      className="hover:text-brand-blue hover:underline"
                    >
                      {SITE_INFO.emails}
                    </a>
                  </p>
                </li>
                <li className="rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-orange bg-white p-5 shadow-xs">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-brand-orange">
                    Website
                  </h3>
                  <p className="mt-1 text-sm text-neutral-700">
                    {SITE_INFO.website}
                  </p>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <h2 className="border-b-2 border-brand-orange pb-2 text-2xl font-bold text-neutral-900">
                Interested in discussing?
              </h2>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
