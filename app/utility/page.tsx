import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { DownloadIcon } from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { UTILITY_DOWNLOADS } from "@/constants/pages";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `Download Utility Software | ${SITE_INFO.name}`,
  description:
    "Support DLL files, AnyDesk, TeamViewer, and Crystal Report utilities for Gtech It World desktop software.",
};

export default function UtilityPage() {
  return (
    <PageShell>
      <PageBanner
        title="Download Utility Software"
        breadcrumbs={[{ label: "Download Utility Software" }]}
      />

      <section className="bg-surface-light py-16">
        <div className="site-container">
          <ScrollReveal variant="up">
            <SectionHeading
              prefix="Download"
              highlight="Utility Software"
              description="Essential runtime libraries and remote support tools used alongside Gtech It World desktop software products."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {UTILITY_DOWNLOADS.map((utility, index) => (
              <ScrollReveal
                key={utility.id}
                variant="up"
                delay={(index % 4) * 65}
                className="h-full"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-xl">
                <div className="aspect-[500/642] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={utility.image}
                    alt={utility.title}
                    width={500}
                    height={642}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 text-center">
                  <div>
                    <h2 className="text-base font-bold text-neutral-900">
                      {utility.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                      {utility.description}
                    </p>
                  </div>
                  <Link
                    href={utility.href}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 bg-brand-blue px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-orange"
                  >
                    <DownloadIcon className="h-4 w-4" />
                    Request Link
                  </Link>
                </div>
              </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ClientsStrip />
    </PageShell>
  );
}
