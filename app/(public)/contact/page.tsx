import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import {
  ExternalLinkIcon,
  GlobeIcon,
  MailIcon,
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

const PHONE_ITEMS = SITE_INFO.phones.split(",").map((phone) => {
  const display = phone.trim();
  return {
    display,
    href: `tel:${display.replace(/[^\d+]/g, "")}`,
  };
});

const EMAIL_ITEMS = SITE_INFO.emails.split(",").map((email) => {
  const address = email.trim();
  return {
    address,
    href: `mailto:${address}`,
  };
});

export default function ContactPage() {
  return (
    <PageShell>
      <PageBanner
        title="Contact Us"
        subtitle="Reach out to our Bilaspur team for project inquiries, product demos, or technical support."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      {/* Unified Contact Section: Left 55% Form / Right 45% Details + Compact Map */}
      <section
        aria-label="Contact Gtech IT World"
        className="bg-surface py-6 sm:py-10 lg:py-12"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[55fr_45fr] lg:items-stretch lg:gap-8">
            {/* Left Column (55%): Contact Form */}
            <div className="flex flex-col rounded-[12px] border border-border bg-white p-5 sm:p-6">
              <div className="mb-5 border-b border-border pb-4">
                <h2 className="text-xl font-bold tracking-[-0.02em] text-secondary">
                  Send Us a Message
                </h2>
                <p className="mt-1 text-sm text-text-muted">
                  Share your requirements and our team will respond promptly.
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Right Column (45%): Compact Contact Details + Embedded Map */}
            <div className="flex min-w-0 flex-col gap-5 lg:h-full">
              {/* Top: Compact Contact Information */}
              <div className="rounded-[12px] border border-border bg-white p-5 sm:p-6 lg:shrink-0">
                <h2 className="mb-4 border-b border-border pb-3 text-lg font-bold tracking-[-0.02em] text-secondary">
                  Contact Information
                </h2>

                <ul className="space-y-3.5 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-primary">
                      <MapPinIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
                        Office Address
                      </p>
                      <p className="mt-0.5 leading-snug text-secondary">
                        {SITE_INFO.address}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-primary">
                      <PhoneIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
                        Phone
                      </p>
                      <div className="mt-0.5 flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
                        {PHONE_ITEMS.map((phone, index) => (
                          <span
                            key={phone.href}
                            className="inline-flex items-center gap-2"
                          >
                            <a
                              href={phone.href}
                              className="w-fit font-medium text-secondary transition-colors hover:text-primary"
                            >
                              {phone.display}
                            </a>
                            {index < PHONE_ITEMS.length - 1 ? (
                              <span
                                aria-hidden="true"
                                className="hidden text-border sm:inline"
                              >
                                |
                              </span>
                            ) : null}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-primary">
                      <MailIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
                        Email
                      </p>
                      <div className="mt-0.5 flex flex-col gap-0.5">
                        {EMAIL_ITEMS.map((email) => (
                          <a
                            key={email.href}
                            href={email.href}
                            className="w-fit break-all font-medium text-secondary transition-colors hover:text-primary sm:break-normal"
                          >
                            {email.address}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-primary">
                      <GlobeIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
                        Website
                      </p>
                      <p className="mt-0.5 font-medium text-secondary">
                        {SITE_INFO.website}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Bottom: Embedded Google Map aligned with Contact Information card */}
              <div className="flex flex-col rounded-[12px] border border-border bg-white p-3 sm:p-4 lg:flex-1">
                <div className="h-[280px] w-full rounded-[8px] border border-border bg-surface lg:h-auto lg:min-h-[260px] lg:flex-1">
                  <iframe
                    title="Gtech IT World office location map in Bilaspur, Chhattisgarh"
                    src={CONTACT_MAP_EMBED_URL}
                    width="100%"
                    height="100%"
                    style={{
                      width: "100%",
                      height: "100%",
                      border: 0,
                      display: "block",
                      borderRadius: "7px",
                    }}
                    className="block h-full w-full rounded-[7px] border-0"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 lg:shrink-0">
                  <span className="truncate text-xs font-medium text-text-muted">
                    Bilaspur, Chhattisgarh
                  </span>
                  <a
                    href={CONTACT_MAP_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Get Directions
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
