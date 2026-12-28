import Image from "next/image";
import Link from "next/link";
import { ABOUT_HIGHLIGHT_IMAGE } from "@/constants/home";
import { ArrowRightIcon } from "@/components/shared/Icons";

export function AboutSection() {
  return (
    <section id="about" className="bg-surface py-10 sm:py-12 lg:py-16">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-primary">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-5 rounded-full bg-accent"
              />
              Who We Are
            </p>

            <h2 className="text-2xl font-bold leading-tight tracking-[-0.02em] text-secondary sm:text-3xl lg:text-[34px]">
              Dependable software and IT services from Bilaspur
            </h2>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-text-muted sm:text-base">
              GTECH IT WORLD builds custom business software, responsive
              websites, mobile applications, Bulk SMS gateways, and CCTV
              security installations for organizations across Chhattisgarh and
              beyond—backed by practical engineering and direct local support.
            </p>

            <div className="mt-6">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
              >
                Read about our company, vision &amp; process
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-border bg-white p-2 shadow-xs">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md">
                <Image
                  src={ABOUT_HIGHLIGHT_IMAGE}
                  alt="Gtech IT World workspace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
