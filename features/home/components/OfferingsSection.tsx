import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/shared/Icons";

export function OfferingsSection() {
  return (
    <section
      id="our-offerings"
      aria-label="Complete Technology Solutions"
      className="relative bg-white py-14 sm:py-16 lg:py-[76px]"
    >
      <div className="site-container">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2.5 text-[14px] font-semibold text-[#f27b1d]">
            <span
              aria-hidden="true"
              className="inline-block h-[2.5px] w-7 rounded-full bg-[#f27b1d]"
            />
            Our Offerings
          </p>
          <h2 className="mt-2.5 text-[28px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#181f29] sm:text-[34px] lg:text-[40px]">
            Complete Technology Solutions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[14.5px] leading-relaxed text-[#526071] sm:text-[15.5px]">
            A perfect blend of CCTV &amp; Security Products and IT &amp; Software
            Services for your business needs.
          </p>
        </div>

        {/* Two Side-by-Side Gradient Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:gap-7">
          {/* Card 1: CCTV & Security Products (Soft Peach) */}
          <Link
            href="/products"
            className="group relative flex flex-col overflow-hidden rounded-[24px] border border-[#f5dfc8] bg-gradient-to-br from-[#fff5ea] via-[#fdebd9] to-[#f9dec2] shadow-[0_14px_38px_-22px_rgba(180,90,20,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f2b982] hover:shadow-[0_22px_46px_-20px_rgba(180,90,20,0.34)] sm:min-h-[250px] sm:flex-row sm:items-center lg:min-h-[268px]"
          >
            {/* Mobile top image stage / Desktop full-bleed background */}
            <div className="relative h-[180px] w-full shrink-0 sm:absolute sm:inset-0 sm:h-full sm:w-full">
              <Image
                src="/assets/images/redesign/offering-cctv-camera.jpg"
                alt="White bullet CCTV security camera"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            {/* Soft right-side readability blend on tablet/desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-[#fdebd9]/15 via-44% to-[#fae1c8]/65 sm:block"
            />

            <div className="relative z-10 flex w-full flex-col justify-center px-6 py-6 sm:ml-auto sm:w-[56%] sm:py-8 sm:pr-8 sm:pl-2 lg:w-[52%] lg:pr-10">
              <h3 className="text-[21px] leading-snug font-bold tracking-[-0.02em] text-[#181f29] sm:text-[23px] lg:text-[24px]">
                CCTV &amp; Security Products
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#424f60] sm:text-[14.5px]">
                High-quality surveillance and access control solutions for homes,
                offices and enterprises.
              </p>
              <span className="mt-5 inline-flex w-fit items-center gap-2 text-[14.5px] font-semibold text-[#0b539b] transition-colors group-hover:text-[#08417b]">
                <span>View Products</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Card 2: IT & Software Services (Soft Sky Blue) */}
          <Link
            href="/services"
            className="group relative flex flex-col overflow-hidden rounded-[24px] border border-[#cfe3f8] bg-gradient-to-br from-[#eef6fe] via-[#dfeeff] to-[#cce3fc] shadow-[0_14px_38px_-22px_rgba(11,83,155,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8fc0f4] hover:shadow-[0_22px_46px_-20px_rgba(11,83,155,0.34)] sm:min-h-[250px] sm:flex-row sm:items-center lg:min-h-[268px]"
          >
            {/* Mobile top image stage / Desktop full-bleed background */}
            <div className="relative h-[180px] w-full shrink-0 sm:absolute sm:inset-0 sm:h-full sm:w-full">
              <Image
                src="/assets/images/redesign/offering-it-laptop.jpg"
                alt="Modern laptop displaying software development code with floating UI icons"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            {/* Soft right-side readability blend on tablet/desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-[#dfeeff]/15 via-50% to-[#d2e6fc]/65 sm:block"
            />

            <div className="relative z-10 flex w-full flex-col justify-center px-6 py-6 sm:ml-auto sm:w-[51%] sm:py-8 sm:pr-7 sm:pl-2 lg:w-[46%] lg:pr-8">
              <h3 className="text-[21px] leading-snug font-bold tracking-[-0.02em] text-[#181f29] sm:text-[23px] lg:text-[24px]">
                IT &amp; Software Services
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#424f60] sm:text-[14.5px]">
                Custom software development, web solutions and IT services to
                grow your business.
              </p>
              <span className="mt-5 inline-flex w-fit items-center gap-2 text-[14.5px] font-semibold text-[#0b539b] transition-colors group-hover:text-[#08417b]">
                <span>View Services</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
