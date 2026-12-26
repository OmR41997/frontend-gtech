import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ClientsStrip } from "@/features/home/components/ClientsStrip";
import { PROCESS_STEPS } from "@/constants/home";
import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: `About Us | ${SITE_INFO.name}`,
  description: SITE_INFO.description,
};

export default function AboutUsPage() {
  return (
    <PageShell>
      <PageBanner title="About Us" breadcrumbs={[{ label: "About Us" }]} />

      <section className="bg-white py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ScrollReveal variant="left" className="lg:col-span-8">
              <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900 sm:text-3xl">
                About <span className="text-brand-blue">Us</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
                GTECH IT WORLD is a software company in Bilaspur working on
                extensive projects in Website Designing, Website Development,
                Mobile Application Development, CCTV Camera Installations, and
                custom business software solutions. Our Website and Mobile
                Development professionals are committed to delivering creative,
                high-quality work with a quick turnaround time.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
                Our team brings deep expertise across cutting-edge technologies,
                including software development, graphics designing, online
                stores, eCommerce portals, business websites, Android and iOS
                app development, internet marketing, Search Engine Optimization
                (SEO), and Social Media Optimization (SMO). We build reliable
                solutions tailored to each client&apos;s exact requirements using
                HTML5, CSS3, WordPress, Magento, PHP, Java, .NET, Joomla,
                CakePHP, CodeIgniter, and modern web frameworks.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-blue bg-surface-light p-6 shadow-xs">
                  <h3 className="text-base font-bold uppercase text-brand-blue">
                    Our Vision
                  </h3>
                  <p className="mt-2 text-sm text-neutral-700">
                    Be the company that best understands its employees and
                    customers, delivering consistent value to become the most
                    preferred business solution provider.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 border-l-4 border-l-brand-orange bg-surface-light p-6 shadow-xs">
                  <h3 className="text-base font-bold uppercase text-brand-orange">
                    Our Mission
                  </h3>
                  <p className="mt-2 text-sm text-neutral-700">
                    Plan, develop, and deliver quality services that help
                    customers achieve their business objectives through
                    innovative, responsive service.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal
              variant="right"
              delay={120}
              className="flex justify-center lg:col-span-4"
            >
              <Image
                src="/assets/images/about/dc3.png"
                alt="Gtech It World software and web technology solutions"
                width={440}
                height={560}
                className="h-auto w-full max-w-[380px]"
              />
            </ScrollReveal>
          </div>

          {/* Development Process */}
          <ScrollReveal variant="up" className="mt-14 border-t border-neutral-200 pt-12">
            <h2 className="text-center text-2xl font-bold uppercase tracking-wide text-neutral-900">
              How We <span className="text-brand-blue">Work</span>
            </h2>
            <div className="mt-8 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.id}
                  className="flex h-full flex-col items-center rounded-2xl border border-slate-200/80 bg-surface-light p-6 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-md"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-brand-blue p-2.5">
                    <Image
                      src={step.iconSrc}
                      alt={step.iconAlt}
                      width={80}
                      height={75}
                      className="h-11 w-11 object-contain"
                    />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-neutral-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                href="/contact"
                className="inline-block rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-hover px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:text-[13px]"
              >
                Start a Project With Us
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <ClientsStrip />
    </PageShell>
  );
}
