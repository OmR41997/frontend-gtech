import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/shared/Icons";

export function HeroSlider() {
  return (
    <section
      id="home"
      aria-label="Complete Security and IT Solutions for Your Business"
      className="relative w-full overflow-hidden bg-[#184f86]"
    >
      <div className="relative min-h-[470px] w-full sm:min-h-[510px] lg:h-[540px] xl:h-[560px]">
        {/* Background photography: deep blue office building backdrop + dual white CCTV cameras on right concrete wall */}
        <Image
          src="/assets/images/redesign/hero-banner.png"
          alt="Dual white bullet and dome CCTV surveillance cameras mounted on a concrete wall"
          fill
          sizes="100vw"
          preload
          className="object-cover object-right"
        />

        {/* Smooth corporate blue scrim on the left half for crisp white headline contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#114275]/88 via-[#17518b]/62 via-48% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b2f57]/35 to-transparent"
        />

        {/* Left-Aligned Hero Content */}
        <div className="site-container relative z-10 flex h-full min-h-[470px] flex-col justify-center py-14 sm:min-h-[510px] lg:h-[540px] xl:h-[560px]">
          <div className="max-w-[540px]">
            {/* Category Pill Badge */}
            <div className="mb-6 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-white/45 bg-white/10 px-4 py-1.5 text-[12px] font-medium tracking-wide text-white backdrop-blur-xs sm:text-[13px]">
              <span>CCTV &amp; Security</span>
              <span className="text-white/55" aria-hidden="true">
                |
              </span>
              <span>IT Solutions</span>
              <span className="text-white/55" aria-hidden="true">
                |
              </span>
              <span>Software Development</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[36px] leading-[1.09] font-bold tracking-[-0.025em] text-white drop-shadow-[0_2px_18px_rgba(8,30,58,0.4)] sm:text-[46px] lg:text-[52px]">
              Complete Security &amp;
              <br />
              IT Solutions for
              <br />
              Your Business
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-[470px] text-[15px] leading-[1.55] font-normal text-white/92 drop-shadow-[0_1px_12px_rgba(8,30,58,0.45)] sm:text-[17px]">
              CCTV Surveillance, Access Control, Networking and Custom Software
              Solutions — All in One Place.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#f26513] px-6 py-3 text-[14.5px] font-semibold text-white shadow-[0_8px_22px_-6px_rgba(242,101,19,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d8540b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Products
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center rounded-lg border border-white/65 bg-white/10 px-6 py-3 text-[14.5px] font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
