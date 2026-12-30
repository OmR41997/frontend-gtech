"use client";

import { useEffect, useState } from "react";
import { clientsService } from "@/features/admin/services/clients.service";
import type { ClientRecord } from "@/features/admin/types/admin.types";
import { ProductImage } from "@/features/products/components/ProductImage";

export function ClientsStrip() {
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    clientsService
      .listPublic({ limit: 100, sortBy: "name", orderBy: "asc" })
      .then((res) => {
        if (active) setClients(res.data);
      })
      .catch(() => {
        // Hide strip gracefully if API is unreachable
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!loaded || clients.length === 0) {
    return null;
  }

  const repeatedLogos = [...clients, ...clients];

  return (
    <section
      id="clients"
      aria-label="Our clientele"
      className="border-t border-white/10 bg-[#061526] py-8 sm:py-10"
    >
      <div className="site-container mb-5 flex items-center justify-center">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-200">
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
            const isClone = index >= clients.length;
            const href = client.website || undefined;
            const content = (
              <div className="preserve-light flex h-[58px] w-[128px] items-center justify-center rounded-md border border-white/15 bg-white px-3 py-2 transition-colors duration-200 hover:border-accent/60 sm:h-[68px] sm:w-[150px]">
                {client.logo ? (
                  <ProductImage
                    src={client.logo}
                    alt={isClone ? "" : client.name}
                    width={200}
                    height={120}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <span className="line-clamp-2 text-center text-xs font-semibold text-slate-900">
                    {client.name}
                  </span>
                )}
              </div>
            );

            return (
              <div
                key={`${client._id || client.id}-${index}`}
                aria-hidden={isClone || undefined}
                className="shrink-0 pr-5 sm:pr-7"
              >
                {href && !isClone ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={client.name}
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
