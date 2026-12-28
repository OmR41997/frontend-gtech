import Link from "next/link";
import { SITE_INFO } from "@/constants/site";
import { ArrowRightIcon, PhoneIcon } from "@/components/shared/Icons";

export function CtaBanner() {
  return (
    <section aria-label="Start a project" className="bg-primary py-14 sm:py-16">
      <div className="site-container">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
              Planning a software, website, or security project?
            </h2>
            <p className="mt-2 text-sm text-white/85 sm:text-base">
              Speak with our Bilaspur team to schedule a live product demo or
              request a practical project estimate.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface"
            >
              Contact Us
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <a
              href={SITE_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-transparent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <PhoneIcon className="h-4 w-4" />
              {SITE_INFO.primaryPhone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
