import Image from "next/image";
import { CLIENT_LOGOS } from "@/constants/home";

export function ClientsStrip() {
  const repeatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="clients"
      aria-label="Our clientele"
      className="relative overflow-hidden bg-gradient-to-r from-brand-navy via-brand-blue to-brand-navy py-7 sm:py-9"
    >
      <div className="marquee-fade-mask overflow-hidden">
        <div className="animate-clients-marquee flex w-max items-center gap-4 px-3 sm:gap-6">
          {repeatedLogos.map((client, index) => (
            <div
              key={`${client.id}-${index}`}
              aria-hidden={index >= CLIENT_LOGOS.length}
              className="flex h-[68px] w-[132px] shrink-0 items-center justify-center rounded-xl bg-white p-2.5 shadow-md transition-transform duration-200 hover:scale-105 sm:h-[82px] sm:w-[156px] sm:p-3"
            >
              <Image
                src={client.image}
                alt={index < CLIENT_LOGOS.length ? client.name : ""}
                width={200}
                height={120}
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
