import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/shared/Icons";

export function CtaBanner() {
  return (
    <section
      aria-label="Secure your space and streamline your business"
      className="relative w-full overflow-hidden bg-[#102f54]"
    >
      <div className="relative min-h-[250px] w-full sm:min-h-[270px] lg:min-h-[285px]">
        {/* Full-bleed dusk skyline & bullet CCTV camera background */}
        <Image
          src="/assets/images/redesign/cta-banner.png"
          alt="White bullet CCTV security camera overlooking a twilight city skyline"
          fill
          sizes="100vw"
          className="object-cover object-right"
        />

        {/* Deep navy gradient scrim for crisp left-side white typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0c2747]/95 via-[#133b66]/82 via-55% to-transparent"
        />

        <div className="site-container relative z-10 flex min-h-[250px] flex-col justify-center py-12 sm:min-h-[270px] lg:min-h-[285px]">
          <div className="max-w-xl">
            <h2 className="text-[28px] leading-[1.15] font-bold tracking-[-0.025em] text-white sm:text-[34px] lg:text-[38px]">
              Secure Your Space,
              <br />
              Streamline Your Business
            </h2>
            <p className="mt-3.5 text-[14.5px] leading-relaxed text-white/88 sm:text-[15.5px]">
              Get the right security products and IT solutions from Gtech IT
              World.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#f26513] px-6 py-3 text-[14.5px] font-semibold text-white shadow-[0_8px_22px_-6px_rgba(242,101,19,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d8540b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us Today
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
