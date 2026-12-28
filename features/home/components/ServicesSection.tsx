import Link from "next/link";
import { SERVICES } from "@/constants/home";
import { ArrowRightIcon, ServiceIcon } from "@/components/shared/Icons";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-10 sm:py-12 lg:py-16">
      <div className="site-container">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
          <SectionHeading
            eyebrow="Our Services"
            title="Core IT & Software Services"
            description="End-to-end engineering, digital marketing, connectivity, and hosting services tailored for businesses of every scale."
            className="mb-0"
          />

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            View All 7 Services
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* Clean 2-Column Editorial Service Index */}
        <div className="grid grid-cols-1 border-t border-border md:grid-cols-2 md:gap-x-10">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.id} variant="up" delay={(index % 2) * 50}>
              <article className="group flex h-full items-start gap-4 border-b border-border py-5 transition-colors hover:bg-surface/60 md:-mx-3 md:rounded-md md:px-3 sm:py-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                  <ServiceIcon iconKey={service.iconKey} className="h-6 w-6" />
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-secondary transition-colors group-hover:text-primary">
                    <Link href={service.href}>{service.title}</Link>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    aria-label={`Learn more about ${service.title}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors group-hover:text-accent"
                  >
                    Learn more
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
