import Image from "next/image";
import Link from "next/link";
import {
  BsCameraVideo,
  BsDoorOpen,
  BsFingerprint,
  BsTelephone,
} from "react-icons/bs";
import { ArrowRightIcon } from "@/components/shared/Icons";

const SECURITY_PILLARS = [
  {
    label: "CCTV Surveillance",
    detail: "HD, IP Cameras & DVR",
    href: "/products/cctv",
    icon: BsCameraVideo,
  },
  {
    label: "Biometric Systems",
    detail: "Attendance & Access",
    href: "/products/biometric-machine",
    icon: BsFingerprint,
  },
  {
    label: "Intercom Systems",
    detail: "Indoor Security Audio",
    href: "/products#hardware",
    icon: BsTelephone,
  },
  {
    label: "Video Door Phone",
    detail: "Smart Entry & VDP",
    href: "/products/video-door-phone",
    icon: BsDoorOpen,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-surface py-12 sm:py-14 lg:py-20">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-5 rounded-full bg-accent"
              />
              15+ Years of Trust · Security &amp; Surveillance Experts
            </p>

            <h2 className="text-2xl font-bold leading-tight tracking-[-0.02em] text-secondary sm:text-3xl lg:text-[36px]">
              Complete Security &amp; Surveillance Solutions in Bilaspur
            </h2>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-text-muted sm:text-base">
              With 15+ years of trust, GTECH IT WORLD delivers dependable CCTV
              cameras, biometric attendance systems, indoor intercoms, and video
              door phones (VDP) for homes, offices, shops, and
              institutions—backed by direct local installation and responsive
              support.
            </p>

            {/* 4 Core Security Pillars */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SECURITY_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex items-center gap-3.5 rounded-xl border border-border bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_10px_24px_-14px_rgba(20,102,171,0.28)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-secondary group-hover:text-primary">
                        {item.label}
                      </p>
                      <p className="truncate text-xs text-text-muted">
                        {item.detail}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/products#hardware"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover"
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

          {/* Security Visual with subtle camera-viewfinder corner brackets */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-border bg-white p-2.5 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.18)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -left-1.5 h-6 w-6 rounded-tl-lg border-t-[3px] border-l-[3px] border-primary"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-1.5 -bottom-1.5 h-6 w-6 rounded-br-lg border-r-[3px] border-b-[3px] border-accent"
              />
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image
                  src="/assets/images/hero/hero-security.jpg"
                  alt="Commercial premises secured with mounted dome and bullet CCTV cameras"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-secondary-deep/80 via-secondary-deep/30 to-transparent px-4 py-3">
                  <p className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-white uppercase">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-accent"
                    />
                    CCTV · Biometric · Intercom · VDP
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
