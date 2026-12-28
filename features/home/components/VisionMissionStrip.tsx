import Link from "next/link";
import { SITE_INFO } from "@/constants/site";
import {
  ArrowRightIcon,
  EyeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TargetIcon,
} from "@/components/shared/Icons";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function VisionMissionStrip() {
  return (
    <section
      id="mission"
      aria-label="Vision, Mission, and Contact"
      className="bg-secondary py-16 text-white sm:py-20"
    >
      <div className="site-container">
        {/* Asymmetric 2-Panel Corporate Band */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal variant="left" className="lg:col-span-7">
            <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-white/80">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-5 rounded-full bg-accent"
              />
              Our Purpose
            </p>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
              Clear goals and dependable service
            </h2>

            <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
              <div className="flex items-start gap-4 py-6">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/10 text-accent">
                  <EyeIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">Our Vision</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    Be the company that best understands its employees and
                    customers, delivering consistent value and earning lasting
                    loyalty as a preferred business solution provider.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-6">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/10 text-accent">
                  <TargetIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">Our Mission</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    Plan, develop, and deliver quality IT services that help
                    clients meet their business objectives through innovative,
                    dependable customer support.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Direct Contact Panel in exact Logo Blue (#1870B8) */}
          <ScrollReveal variant="right" delay={80} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl bg-primary p-7 sm:p-9">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Visit Our Bilaspur Office
                </h3>
                <p className="mt-2 text-sm text-white/85">
                  Reach out directly for live software demos, project estimates,
                  or security site inspections.
                </p>

                <ul className="mt-7 space-y-4 text-sm text-white">
                  <li className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-white/85" />
                    <span className="leading-relaxed">{SITE_INFO.address}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-white/85" />
                    <a
                      href={SITE_INFO.primaryPhoneHref}
                      className="font-medium hover:underline"
                    >
                      {SITE_INFO.phones}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-white/85" />
                    <a
                      href={`mailto:${SITE_INFO.primaryEmail}`}
                      className="break-all font-medium hover:underline sm:break-normal"
                    >
                      {SITE_INFO.primaryEmail}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-surface"
                >
                  Schedule a Consultation
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
