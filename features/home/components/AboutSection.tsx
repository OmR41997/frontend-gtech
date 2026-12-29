import Image from "next/image";
import Link from "next/link";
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
              15+ Years of Trust · Home Security Company
            </p>

            <h2 className="text-2xl font-bold leading-tight tracking-[-0.02em] text-secondary sm:text-3xl lg:text-[34px]">
              Complete Security &amp; Surveillance Solutions in Bilaspur
            </h2>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-text-muted sm:text-base">
              With 15+ years of trust, GTECH IT WORLD delivers Next-Gen CCTV &amp;
              smart security products—including IP cameras, DVRs, biometric
              attendance systems, and video door phones—for homes, offices,
              shops, and institutions, along with business software and IT
              services backed by direct local installation and support.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                href="/products#hardware"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Explore Security Products
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/about-us"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary transition-colors hover:text-primary"
              >
                About our company
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-border bg-white p-2 shadow-xs">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md">
                <Image
                  src="/assets/images/hero/hero-security.jpg"
                  alt="Commercial premises secured with mounted dome and bullet CCTV cameras"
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
