import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ArrowRightIcon } from "@/components/shared/Icons";
import { SITE_INFO } from "@/constants/site";
import { LiveClientsGrid } from "@/features/clients/components/LiveClientsGrid";

export const metadata: Metadata = {
  title: `Our Clientele | ${SITE_INFO.name}`,
  description:
    "Organizations, brands, and partners who trust Gtech It World for software, web, and security solutions.",
};

export default function ClientsPage() {
  return (
    <PageShell>
      <PageBanner
        title="Our Clientele"
        subtitle="Organizations and businesses that have partnered with Gtech IT World."
        breadcrumbs={[{ label: "Our Clientele" }]}
      />

      <section className="bg-surface py-12 sm:py-16 lg:py-20">
        <div className="site-container space-y-14">
          <LiveClientsGrid />

          {/* Partner CTA Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary via-secondary to-secondary-deep px-6 py-10 text-white shadow-sm sm:px-10 sm:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-primary/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 left-1/4 h-48 w-48 rounded-full bg-accent/20 blur-3xl"
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Partner With Us
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Ready to build something dependable together?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Let&apos;s discuss custom software, web development, or
                  security systems tailored to your organization.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Start a Conversation
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/18"
                >
                  View Portfolio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
