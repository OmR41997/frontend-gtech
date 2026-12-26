import Link from "next/link";
import { SITE_INFO } from "@/constants/site";

export function VisionMissionStrip() {
  return (
    <section id="contact" aria-label="Vision, Mission, and Contact">
      <div className="site-container relative z-20 lg:-mt-20">
        <div className="grid grid-cols-1 items-stretch shadow-xl md:grid-cols-3">
          {/* Our Vision */}
          <div className="flex h-full flex-col bg-brand-blue-alt p-7 text-white sm:p-8">
            <h2 className="text-xl font-bold uppercase tracking-wide">
              Our Vision
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/95">
              Be the company that best understands their employees and
              customers. We aim to deliver consistent value and build customer
              loyalty to become the most preferred business solution provider.
            </p>
            <div className="mt-auto pt-5">
              <Link
                href="/about-us"
                className="inline-block bg-brand-orange px-5 py-2 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Read more
              </Link>
            </div>
          </div>

          {/* Our Mission */}
          <div className="flex h-full flex-col bg-brand-blue p-7 text-white sm:p-8">
            <h2 className="text-xl font-bold uppercase tracking-wide">
              Our Mission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/95">
              To plan, develop and deliver quality services for our customers so
              that they can achieve their business objectives.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/95">
              To grow constantly and create an identity through innovative and
              advanced customer service.
            </p>
          </div>

          {/* Contact Us */}
          <div className="flex h-full flex-col bg-brand-blue-alt p-7 text-white sm:p-8">
            <h2 className="text-xl font-bold uppercase tracking-wide">
              Contact Us
            </h2>
            <dl className="mt-3 space-y-2.5 text-sm text-white/95">
              <div className="grid grid-cols-[72px_1fr] gap-2 border-b border-dashed border-white/25 pb-2">
                <dt className="font-semibold text-white">Address:</dt>
                <dd>{SITE_INFO.shortAddress}</dd>
              </div>
              <div className="grid grid-cols-[72px_1fr] gap-2 border-b border-dashed border-white/25 pb-2">
                <dt className="font-semibold text-white">Phone:</dt>
                <dd>{SITE_INFO.phones}</dd>
              </div>
              <div className="grid grid-cols-[72px_1fr] gap-2">
                <dt className="font-semibold text-white">Email:</dt>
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
        </div>
      </div>
    </section>
  );
}
