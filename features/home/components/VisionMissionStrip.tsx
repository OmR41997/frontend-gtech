import Link from "next/link";
import { SITE_INFO } from "@/constants/site";
import {
  ArrowRightIcon,
  EyeIcon,
  MapPinIcon,
  TargetIcon,
} from "@/components/shared/Icons";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function VisionMissionStrip() {
  return (
    <section
      id="contact"
      aria-label="Vision, Mission, and Contact"
      className="relative z-20 bg-white pt-6 lg:-mt-16 lg:bg-transparent lg:pt-0 xl:-mt-20"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-white/15 shadow-[0_24px_55px_rgba(6,43,59,0.18)] md:grid-cols-2 lg:grid-cols-3 lg:divide-x lg:divide-white/15">
          {/* Our Vision */}
          <ScrollReveal
            variant="up"
            delay={0}
            className="h-full"
          >
            <div className="group/box flex h-full flex-col bg-gradient-to-br from-[#0f5b93] to-brand-blue-alt p-7 text-white transition-all duration-300 hover:brightness-[1.06] sm:p-8">
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20 transition-transform duration-300 group-hover/box:-translate-y-0.5 group-hover/box:scale-105">
                <EyeIcon className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-extrabold uppercase tracking-wider">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Be the company that best understands their employees and
                customers. We aim to deliver consistent value and build customer
                loyalty to become the most preferred business solution provider.
              </p>
              <div className="mt-auto pt-6">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-orange px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Read more
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Our Mission */}
          <ScrollReveal
            variant="up"
            delay={120}
            className="h-full"
          >
            <div className="group/box flex h-full flex-col bg-gradient-to-br from-brand-navy to-brand-blue p-7 text-white transition-all duration-300 hover:brightness-[1.08] sm:p-8">
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20 transition-transform duration-300 group-hover/box:-translate-y-0.5 group-hover/box:scale-105">
                <TargetIcon className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-extrabold uppercase tracking-wider">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                To plan, develop and deliver quality services for our customers so
                that they can achieve their business objectives.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                To grow constantly and create an identity through innovative and
                advanced customer service.
              </p>
            </div>
          </ScrollReveal>

          {/* Contact Us */}
          <ScrollReveal
            variant="up"
            delay={240}
            className="h-full md:col-span-2 lg:col-span-1"
          >
            <div className="group/box flex h-full flex-col bg-gradient-to-br from-[#0f5b93] to-brand-blue-alt p-6 text-white transition-all duration-300 hover:brightness-[1.06] sm:p-8">
              <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20 transition-transform duration-300 group-hover/box:-translate-y-0.5 group-hover/box:scale-105">
                <MapPinIcon className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-extrabold uppercase tracking-wider">
                Contact Us
              </h2>
              <dl className="mt-3 space-y-2.5 text-sm text-white/90">
                <div className="grid grid-cols-1 gap-0.5 border-b border-dashed border-white/20 pb-2.5 sm:grid-cols-[72px_1fr] sm:gap-2">
                  <dt className="font-bold text-white">Address:</dt>
                  <dd>{SITE_INFO.shortAddress}</dd>
                </div>
                <div className="grid grid-cols-1 gap-0.5 border-b border-dashed border-white/20 pb-2.5 sm:grid-cols-[72px_1fr] sm:gap-2">
                  <dt className="font-bold text-white">Phone:</dt>
                  <dd>
                    <a href={SITE_INFO.primaryPhoneHref} className="hover:underline">
                      {SITE_INFO.phones}
                    </a>
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[72px_1fr] sm:gap-2">
                  <dt className="font-bold text-white">Email:</dt>
                  <dd className="break-all sm:break-normal">
                    <a
                      href={`mailto:${SITE_INFO.primaryEmail}`}
                      className="hover:underline"
                    >
                      {SITE_INFO.primaryEmail}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
