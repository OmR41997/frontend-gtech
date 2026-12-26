import Image from "next/image";
import { CLIENT_LOGOS } from "@/constants/home";

export function ClientsStrip() {
  const repeatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="clients"
      aria-label="Our clientele"
      className="overflow-hidden bg-brand-blue py-6"
    >
      <div className="animate-clients-marquee flex w-max items-center gap-6 px-3">
        {repeatedLogos.map((client, index) => (
          <div
            key={`${client.id}-${index}`}
            aria-hidden={index >= CLIENT_LOGOS.length}
            className="flex h-[84px] w-[150px] shrink-0 items-center justify-center bg-white p-2 shadow-sm"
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
    </section>
  );
}
