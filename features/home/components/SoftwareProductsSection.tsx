import Image from "next/image";
import Link from "next/link";
import { BsCodeSlash, BsDisplay, BsLayers } from "react-icons/bs";
import { ArrowRightIcon } from "@/components/shared/Icons";

const SOLUTION_PILLARS = [
  {
    label: "Software Development",
    icon: BsCodeSlash,
  },
  {
    label: "Business Software",
    icon: BsLayers,
  },
  {
    label: "IT Infrastructure",
    icon: BsDisplay,
  },
];

export function SoftwareProductsSection() {
  return (
    <section
      id="it-solutions"
      aria-label="IT and Software Solutions"
      className="bg-white pb-14 pt-2 sm:pb-16 lg:pb-20"
    >
      <div className="site-container">
        <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#edf1f6] shadow-[0_10px_34px_-16px_rgba(15,35,60,0.16)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Image with clean angled diagonal edge on desktop */}
            <div className="relative min-h-[250px] overflow-hidden sm:min-h-[300px] lg:col-span-5 lg:min-h-[310px] lg:[clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]">
              <Image
                src="/assets/images/redesign/it-software-laptop.png"
                alt="Laptop displaying custom software code on a modern wooden office desk"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            {/* Right Content Panel */}
            <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:col-span-7 lg:py-9 lg:pr-10 lg:pl-4">
              <h2 className="text-[28px] leading-tight font-bold tracking-[-0.025em] text-[#0f1f33] sm:text-[34px]">
                IT &amp; Software Solutions
              </h2>
              <div
                aria-hidden="true"
                className="mt-2.5 mb-4 h-[3px] w-16 rounded-full bg-[#f26513]"
              />
              <p className="max-w-xl text-[15px] leading-relaxed text-[#3a4a5e] sm:text-[16px]">
                Custom software development, business management systems, and IT
                infrastructure solutions to grow your business.
              </p>

              {/* 3 Feature Columns */}
              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-slate-300/80">
                {SOLUTION_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 sm:px-4 sm:first:pl-0 sm:last:pr-0"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center text-[#0d5ca6]">
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </span>
                      <span className="text-[13.5px] leading-snug font-bold text-[#102033]">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Right-aligned Learn More Button */}
              <div className="mt-7 flex lg:justify-end">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0d5ca6] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(13,92,166,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0a4b88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d5ca6]"
                >
                  Learn More
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
