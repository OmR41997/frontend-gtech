import Image from "next/image";
import Link from "next/link";
import { ABOUT_HIGHLIGHT_IMAGE, PROCESS_STEPS } from "@/constants/home";
import { ArrowRightIcon } from "@/components/shared/Icons";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const HIGHLIGHTS = [
  { label: "ISO 9001:2015", detail: "Certified Quality" },
  { label: "16+ Suites", detail: "Software Products" },
  { label: "8 Hardware", detail: "Security & IT Lines" },
];

export function AboutSection() {
  return (
    <section id="about" className="relative bg-white py-14 sm:py-16 lg:py-24">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <ScrollReveal variant="left" className="lg:col-span-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-[36px]">
              About <span className="text-brand-blue">Gtech It World</span>
            </h2>
            <p className="mt-2.5 text-base font-semibold text-slate-700 sm:text-lg">
              Our goal has always been to serve our clients to grow their
              business using our unique solutions.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
              GTECH IT WORLD is a software company in Bilaspur working on
              extensive projects in Software Development, Website Designing,
              Website Development, Mobile Application Development, CCTV Camera
              Installations, and all other software development solutions. Our
              Website and Mobile Development professionals are committed to
              delivering work that pushes the limits of creativity with a quick
              turnaround time and utmost quality. We provide all kinds of
              services related to web and software technology.
            </p>

            {/* Quick Facts Strip */}
            <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3 sm:max-w-lg">
              {HIGHLIGHTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-slate-200/80 bg-surface-light px-3 py-3 text-center sm:px-4"
                >
                  <p className="text-sm font-extrabold text-brand-navy sm:text-base">
                    {fact.label}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Process Grid */}
            <div className="mt-8 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2">
              {PROCESS_STEPS.map((step, index) => (
                <div
                  key={step.id}
                  className="group relative flex h-full items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-3.5 text-xs font-extrabold text-slate-200 transition-colors group-hover:text-brand-orange/60"
                  >
                    0{index + 1}
                  </span>
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-navy to-brand-blue p-2.5 shadow-sm">
                    <Image
                      src={step.iconSrc}
                      alt={step.iconAlt}
                      width={80}
                      height={75}
                      className="h-9 w-9 object-contain"
                    />
                  </div>
                  <div className="pr-5">
                    <h3 className="text-[15.5px] font-bold text-brand-navy">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-blue sm:text-[13px]"
              >
                Learn More About Us
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal
            variant="right"
            delay={120}
            className="flex justify-center lg:col-span-4"
          >
            <div className="relative w-full max-w-[390px] overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-surface-light via-white to-brand-blue/[0.06] p-6 shadow-xl shadow-brand-navy/[0.06]">
              <Image
                src={ABOUT_HIGHLIGHT_IMAGE}
                alt="Web, mobile, cloud, and software development ecosystem illustration"
                width={440}
                height={560}
                className="h-auto w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
