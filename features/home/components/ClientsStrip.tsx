import Image from "next/image";
import { CLIENT_LOGOS } from "@/constants/home";

export function ClientsStrip() {
  const repeatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="clients"
      aria-label="Our clientele"
      className="border-t border-border bg-surface py-8 sm:py-10"
    >
      <div className="site-container mb-5 flex items-center justify-center">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-5 rounded-full bg-accent"
          />
          Our Clientele
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-5 rounded-full bg-accent"
          />
        </p>
      </div>

      <div className="marquee-fade-mask overflow-hidden">
        {/* Using per-item right padding with gap-0 ensures translateX(-50%) wraps seamlessly with zero jump */}
        <div className="animate-clients-marquee flex w-max items-center">
          {repeatedLogos.map((client, index) => {
            const isClone = index >= CLIENT_LOGOS.length;
            return (
              <div
                key={`${client.id}-${index}`}
                aria-hidden={isClone || undefined}
                className="shrink-0 pr-5 sm:pr-7"
              >
                <div className="flex h-[58px] w-[128px] items-center justify-center rounded-md border border-border bg-white px-3 py-2 transition-colors duration-200 hover:border-primary/45 sm:h-[68px] sm:w-[150px]">
                  <Image
                    src={client.image}
                    alt={isClone ? "" : client.name}
                    width={200}
                    height={120}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
