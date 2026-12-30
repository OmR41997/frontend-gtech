import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import {
  CodeIcon,
  EyeIcon,
  FileTextIcon,
  LayoutIcon,
  PenToolIcon,
  TargetIcon,
} from "@/components/shared/Icons";
import { PROCESS_STEPS } from "@/constants/home";
import { SITE_INFO } from "@/constants/site";

const STEP_ICONS = [FileTextIcon, LayoutIcon, PenToolIcon, CodeIcon];

export const metadata: Metadata = {
  title: `About Us | ${SITE_INFO.name}`,
  description: SITE_INFO.description,
};

export default function AboutUsPage() {
  return (
    <PageShell>
      <PageBanner
        title="About Us"
        subtitle="Company overview, vision, mission, and how we deliver software and IT projects."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="bg-surface py-10 sm:py-12 lg:py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-secondary sm:text-3xl">
                Our Story
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-text-muted sm:text-base">
                GTECH IT WORLD is a software company in Bilaspur working on
                Website Designing, Website Development, Mobile Application
                Development, Bulk SMS, Domain &amp; Hosting, SEO, CCTV Camera
                Installations, and custom business software solutions.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-text-muted sm:text-base">
                We build maintainable systems tailored to each client&apos;s
                requirements—supporting retail, education, healthcare,
                hospitality, dairy, and trading businesses with practical
                technology and direct local support.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="card-clean p-6">
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-tint text-primary">
                    <EyeIcon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-bold text-secondary">
                    Our Vision
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    Be the company that best understands its employees and
                    customers, delivering consistent value as a preferred
                    business solution provider.
                  </p>
                </div>
                <div className="card-clean p-6">
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-tint text-accent">
                    <TargetIcon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-bold text-secondary">
                    Our Mission
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    Plan, develop, and deliver quality services that help
                    customers achieve their business objectives through
                    responsive support.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-border bg-white p-2 shadow-xs">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md">
                  <Image
                    src="https://res.cloudinary.com/niefrrkx/image/upload/v1798546837/hero-security.jpg"
                    alt="Gtech IT World workspace"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Development Process — lives exclusively on About Us */}
          <div className="mt-12 border-t border-border pt-12">
            <div className="mb-8 max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight text-secondary sm:text-3xl">
                How We Work
              </h2>
              <p className="mt-2 text-sm text-text-muted sm:text-[15px]">
                Every engagement follows a clear four-step lifecycle from
                initial requirements through production deployment.
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step, index) => {
                const Icon = STEP_ICONS[index] ?? CodeIcon;
                return (
                  <li
                    key={step.id}
                    className="card-clean flex h-full flex-col p-6"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-tint text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold text-text-muted">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-secondary">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {step.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
