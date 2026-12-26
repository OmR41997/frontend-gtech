import Link from "next/link";
import { SERVICES } from "@/constants/home";
import { ArrowRightIcon, ServiceIcon } from "@/components/shared/Icons";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-surface-dots bg-surface-silver py-20 lg:py-24"
    >
      <div className="site-container">
        <ScrollReveal variant="up">
          <SectionHeading
            prefix="Our"
            highlight="Services"
            description="We help you reinvent products, experiences and business models to create new value, differentiation and revenue in the digital economy!"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const isBlue = service.accent === "blue";
            return (
              <ScrollReveal
                key={service.id}
                variant="up"
                delay={(index % 3) * 70}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:bg-gradient-to-br hover:from-brand-navy hover:to-brand-blue hover:shadow-xl hover:shadow-brand-navy/20">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105 group-hover:bg-white/15 group-hover:text-white ${
                    isBlue
                      ? "bg-brand-blue/10 text-brand-blue"
                      : "bg-brand-orange/10 text-brand-orange"
                  }`}
                >
                  <ServiceIcon iconKey={service.iconKey} className="h-8 w-8" />
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-brand-navy transition-colors duration-200 group-hover:text-white">
                  <Link href={service.href}>{service.title}</Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 transition-colors duration-200 group-hover:text-white/85">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  aria-label={`Learn more about ${service.title}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-bold uppercase tracking-wider text-brand-blue transition-colors group-hover:text-brand-orange"
                >
                  Learn More
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
