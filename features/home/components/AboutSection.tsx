import Image from "next/image";
import Link from "next/link";
import { BsAwardFill, BsCheckCircleFill } from "react-icons/bs";
import { ArrowRightIcon } from "@/components/shared/Icons";

const ABOUT_HIGHLIGHTS = [
  "CCTV & Surveillance Solutions",
  "Software Development & IT Services",
  "Installation, Support & Maintenance",
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Gtech IT World"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle decorative abstract light-blue & warm peach wave accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M0,330 C160,360 280,455 460,520 L0,520 Z"
          fill="#edf5fd"
          fillOpacity="0.92"
        />
        <path
          d="M1440,260 C1300,340 1180,445 1020,520 L1440,520 Z"
          fill="#fde8d2"
          fillOpacity="0.68"
        />
      </svg>

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Corporate Building Photo with Orange Quarter-Arc Accent & Experience Badge */}
          <div className="relative lg:col-span-6">
            {/* Soft orange curved accent peeking behind the top-left corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 -left-5 h-32 w-32 rounded-tl-[56px] rounded-tr-full rounded-bl-full bg-gradient-to-br from-[#fba84e] to-[#f27b1d] opacity-90 sm:-top-6 sm:-left-6 sm:h-40 sm:w-40"
            />
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[26px] ring-1 ring-slate-200/80 shadow-[0_24px_54px_-20px_rgba(11,35,66,0.3)]">
              <Image
                src="/assets/images/redesign/about-gtech-building.jpg"
                alt="Modern glass and silver corporate office building featuring the Gtech IT World facade sign"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            {/* Subtle floating experience pill */}
            <div className="absolute -bottom-4 right-4 flex items-center gap-3 rounded-2xl border border-[#e5ecf4] bg-white/95 px-4 py-3 shadow-[0_14px_34px_-12px_rgba(11,35,66,0.26)] backdrop-blur-md sm:right-6 sm:px-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff4ea] text-[#f27b1d]">
                <BsAwardFill className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-[15px] font-extrabold text-[#181f29]">
                  15+ Years
                </p>
                <p className="text-[11.5px] font-medium text-[#526071]">
                  ISO 9001:2015 Certified
                </p>
              </div>
            </div>
          </div>

          {/* Right: Copy, Checkmarks & Outline Pill Button */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2.5 text-[14px] font-semibold text-[#f27b1d]">
              <span
                aria-hidden="true"
                className="inline-block h-[2.5px] w-7 rounded-full bg-[#f27b1d]"
              />
              About Gtech IT World
            </p>

            <h2 className="mt-3 text-[28px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#181f29] sm:text-[34px] lg:text-[40px]">
              Your Partner in Security &amp; Digital Transformation
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.68] text-[#455365] sm:text-[15.5px]">
              Gtech IT World delivers trusted CCTV &amp; security products along
              with custom IT and software solutions, helping homes and businesses
              stay secure, efficient and future-ready.
            </p>

            <ul className="mt-6 space-y-3.5">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <BsCheckCircleFill
                    className="h-[19px] w-[19px] shrink-0 text-[#f27b1d]"
                    aria-hidden="true"
                  />
                  <span className="text-[14.5px] font-medium text-[#2d3a4b] sm:text-[15.5px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-[#0b539b] bg-white/90 px-7 py-3 text-[14.5px] font-semibold text-[#0b539b] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0b539b] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b539b]"
              >
                <span>Learn More</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#455365] transition-colors hover:text-[#f27b1d]"
              >
                <span>Talk to an Expert</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
