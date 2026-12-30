import Link from "next/link";
import { BsCodeSlash, BsGlobe, BsHddStack, BsPhone } from "react-icons/bs";
import { ArrowRightIcon } from "@/components/shared/Icons";

const SECONDARY_SERVICES = [
  {
    id: "software-development",
    label: "Software Development",
    href: "/services/software-development",
    icon: BsCodeSlash,
  },
  {
    id: "web-development",
    label: "Web Development",
    href: "/services/web-development",
    icon: BsGlobe,
  },
  {
    id: "mobile-development",
    label: "Mobile Apps",
    href: "/services/mobile-development",
    icon: BsPhone,
  },
  {
    id: "hosting-it",
    label: "IT & Hosting",
    href: "/services/domain-hosting",
    icon: BsHddStack,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-label="Additional IT and software services"
      className="border-t border-white/10 bg-[#07192d] py-7 sm:py-8"
    >
      <div className="site-container">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <p className="text-[11px] font-bold tracking-[0.12em] text-slate-400 uppercase">
              Also Available
            </p>
            <h2 className="mt-0.5 text-base font-semibold text-white sm:text-lg">
              Additional Software &amp; IT Services
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {SECONDARY_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.id}
                  href={service.href}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b1f36] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#4da6ff]/50 hover:bg-[#102946] hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5 text-[#4da6ff]" />
                  {service.label}
                </Link>
              );
            })}

            <Link
              href="/services"
              className="inline-flex items-center gap-1 px-2 py-2 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              View All
              <ArrowRightIcon className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
