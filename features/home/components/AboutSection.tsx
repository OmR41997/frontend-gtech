import Image from "next/image";
import Link from "next/link";
import {
  BsCameraVideo,
  BsDoorOpen,
  BsFingerprint,
  BsShieldCheck,
} from "react-icons/bs";
import { SITE_INFO } from "@/constants/site";
import { ArrowRightIcon } from "@/components/shared/Icons";

const ABOUT_PILLARS = [
  {
    label: "CCTV Surveillance",
    icon: BsCameraVideo,
  },
  {
    label: "Biometric Systems",
    icon: BsFingerprint,
  },
  {
    label: "Video Door Phone",
    icon: BsDoorOpen,
  },
  {
    label: "Installation & AMC",
    icon: BsShieldCheck,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-[#061526] py-12 sm:py-14 lg:py-16">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Branded Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)]">
              <Image
                src="/assets/images/about/agency-studio.jpg"
                alt="Gtech IT World security and surveillance office in Bilaspur"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover brightness-75"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#061526]/80 via-[#0a2540]/45 to-sky-400/15"
              />
              <div className="absolute inset-4 flex items-center justify-center sm:inset-6">
                <div className="w-full max-w-[360px] -rotate-1 rounded-xl border border-white/25 bg-[#071a2f]/90 px-5 py-4 shadow-[0_18px_42px_-12px_rgba(0,0,0,0.75)] backdrop-blur-md">
                  <Image
                    src={SITE_INFO.logoFooterPath}
                    alt={SITE_INFO.name}
                    width={350}
                    height={80}
                    className="mx-auto h-auto w-full max-w-[270px] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Company Content — Security Primary */}
          <div className="lg:col-span-7">
            <p className="mb-2 flex items-center gap-3 text-xs font-bold tracking-[0.12em] text-slate-200 uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-[2.5px] w-10 rounded-full bg-accent"
              />
              About Us
            </p>

            <h2 className="text-3xl leading-tight font-bold tracking-[-0.02em] text-white sm:text-[34px]">
              {SITE_INFO.name}
            </h2>

            <p className="mt-1.5 text-base font-bold text-accent sm:text-[17px]">
              Complete CCTV, Surveillance &amp; Smart Security Solutions
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              With 15+ years of trust in Bilaspur, Gtech IT World specializes in
              CCTV cameras, IP surveillance, DVR/NVR recording, biometric
              attendance systems, intercoms, and video door phones for homes,
              shops, offices, and institutions—with local installation and
              support.
            </p>

            {/* 4 Security Pillars */}
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ABOUT_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs leading-tight font-semibold text-slate-100">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/products#hardware"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Explore Security Products
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/about-us"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-200 transition-colors hover:text-accent"
              >
                Learn More
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
