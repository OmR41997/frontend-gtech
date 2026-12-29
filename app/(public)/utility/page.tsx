import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { DownloadIcon } from "@/components/shared/Icons";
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
        title="Utility Software"
        subtitle="Essential runtime libraries and remote support tools used alongside Gtech IT World desktop software products."
        breadcrumbs={[{ label: "Download Utility Software" }]}
      />

      <section className="bg-surface py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {UTILITY_DOWNLOADS.map((utility) => (
              <article
                key={utility.id}
                className="card-clean card-clean-hover flex h-full flex-col overflow-hidden"
              >
                <div className="aspect-[500/642] w-full overflow-hidden border-b border-border bg-surface">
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
                    <h2 className="text-base font-bold text-secondary">
                      {utility.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-text-muted">
                      {utility.description}
                    </p>
                  </div>
                  <Link
                    href={utility.href}
                    className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
                  >
                    <DownloadIcon className="h-4 w-4" />
                    Request Link
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
