import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  ExternalLinkIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/shared/Icons";
import { ContactForm } from "@/features/contact/components/ContactForm";
import {
  CONTACT_MAP_DIRECTIONS_URL,
  CONTACT_MAP_EMBED_URL,
} from "@/constants/pages";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Contact Us | ${SITE_INFO.name}`,
  description: `Contact ${SITE_INFO.name} in Bilaspur for software development, websites, Bulk SMS, and CCTV security systems.`,
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageBanner title="Contact Us" breadcrumbs={[{ label: "Contact Us" }]} />

      {/* Hero-proportioned Exact Location Map */}
      <section aria-label="Office location map" className="relative w-full bg-slate-200">
        <div className="relative h-[300px] w-full overflow-hidden sm:h-[440px] lg:h-[520px] xl:h-[560px]">
          <iframe
            title="Gtech IT World, Bharti Nagar, Telipara, Chhattisgarh 495001 location map"
            src={CONTACT_MAP_EMBED_URL}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />

          {/* Subtle bottom fade into page section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-navy/20 to-transparent"
          />

          {/* Floating location card aligned to global site grid */}
          <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 hidden sm:block">
            <div className="site-container">
              <div className="pointer-events-auto inline-flex max-w-md items-center gap-4 rounded-2xl border border-white/60 bg-white/95 p-4 shadow-xl shadow-brand-navy/15 backdrop-blur-md">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                    Visit Our Office
                  </p>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-brand-navy">
                    Gtech IT World, Bharti Nagar, Telipara, Chhattisgarh 495001
                  </p>
                </div>
                <a
                  href={CONTACT_MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover px-3.5 py-2 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  Open
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Office Address Card below map (keeps map easy to pan on phones) */}
        <div className="border-b border-slate-200 bg-white px-4 py-4 sm:hidden">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
              <MapPinIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-brand-orange">
                Visit Our Office
              </p>
              <p className="text-xs font-semibold leading-snug text-brand-navy">
                Gtech IT World, Bharti Nagar, Telipara, Chhattisgarh 495001
              </p>
            </div>
            <a
              href={CONTACT_MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-orange px-3 py-1.5 text-[11px] font-bold uppercase text-white"
            >
              Open
              <ExternalLinkIcon className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="bg-surface-light py-16 lg:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <ScrollReveal variant="left" className="lg:col-span-5">
              <h2 className="border-b-2 border-brand-blue pb-2.5 text-2xl font-extrabold text-brand-navy">
                Contact Info
              </h2>
              <ul className="mt-6 space-y-4">
                <li className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-blue bg-white p-5 shadow-xs">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                    <MapPinIcon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                      Address
                    </h3>
                    <p className="mt-1 text-sm text-slate-700">
                      {SITE_INFO.address}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-orange bg-white p-5 shadow-xs">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange">
                    <PhoneIcon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                      Mobile
                    </h3>
                    <p className="mt-1 text-sm text-slate-700">
                      <a
                        href={SITE_INFO.primaryPhoneHref}
                        className="hover:text-brand-blue hover:underline"
                      >
                        {SITE_INFO.phones}
                      </a>
                    </p>
                  </div>
                </li>
                <li className="rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-blue bg-white p-5 shadow-xs">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    Email
                  </h3>
                  <p className="mt-1 text-sm text-slate-700">
                    <a
                      href={`mailto:${SITE_INFO.primaryEmail}`}
                      className="break-words hover:text-brand-blue hover:underline"
                    >
                      {SITE_INFO.emails}
                    </a>
                  </p>
                </li>
                <li className="rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-orange bg-white p-5 shadow-xs">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                    Website
                  </h3>
                  <p className="mt-1 text-sm text-slate-700">
                    {SITE_INFO.website}
                  </p>
                </li>
              </ul>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={100} className="lg:col-span-7">
              <h2 className="border-b-2 border-brand-orange pb-2.5 text-2xl font-extrabold text-brand-navy">
                Interested in discussing?
              </h2>
              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
