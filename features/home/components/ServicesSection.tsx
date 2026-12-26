import Link from "next/link";
import { SERVICES } from "@/constants/home";
import { ArrowRightIcon, ServiceIcon } from "@/components/shared/Icons";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ServicesSection() {
  return (
    <section id="services" className="bg-surface-silver py-16 lg:py-20">
      <div className="site-container">
        <SectionHeading
          prefix="Our"
          highlight="Services"
          description="We help you reinvent products, experiences and business models to create new value, differentiation and revenue in the digital economy!"
        />

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex h-full flex-col items-center bg-white p-7 text-center shadow-sm transition-colors duration-200 hover:bg-brand-blue sm:p-8"
            >
              <div
                className={`transition-colors duration-200 group-hover:text-white ${
                  service.accent === "blue"
                    ? "text-brand-blue"
                    : "text-brand-orange"
                }`}
              >
                <ServiceIcon iconKey={service.iconKey} className="h-11 w-11" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-neutral-900 transition-colors duration-200 group-hover:text-white">
                <Link href={service.href}>{service.title}</Link>
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-neutral-600 transition-colors duration-200 group-hover:text-white/95">
                {service.description}
              </p>

              <Link
                href={service.href}
                aria-label={`Learn more about ${service.title}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold uppercase tracking-wide text-brand-blue transition-colors group-hover:text-white"
              >
                Learn More
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
