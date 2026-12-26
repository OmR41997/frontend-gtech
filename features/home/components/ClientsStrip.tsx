import Image from "next/image";
import { CLIENT_LOGOS } from "@/constants/home";

export function ClientsStrip() {
  const repeatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="clients"
      aria-label="Our clientele"
      className="relative overflow-hidden bg-gradient-to-r from-brand-navy via-brand-blue to-brand-navy py-9"
    >
      <div className="marquee-fade-mask overflow-hidden">
        <div className="animate-clients-marquee flex w-max items-center gap-6 px-3">
          {repeatedLogos.map((client, index) => (
            <div
              key={`${client.id}-${index}`}
              aria-hidden={index >= CLIENT_LOGOS.length}
              className="flex h-[82px] w-[156px] shrink-0 items-center justify-center rounded-xl bg-white p-3 shadow-md transition-transform duration-200 hover:scale-105"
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
