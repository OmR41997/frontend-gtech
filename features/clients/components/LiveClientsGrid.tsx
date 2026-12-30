"use client";

import { useEffect, useState } from "react";
import { BsArrowClockwise, BsBuilding, BsGeoAlt } from "react-icons/bs";
import { clientsService } from "@/features/admin/services/clients.service";
import type { ClientRecord } from "@/features/admin/types/admin.types";
import { ProductImage } from "@/features/products/components/ProductImage";
import { getApiErrorMessage } from "@/services/api-error";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function ClientsGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-2xl border border-border bg-white"
        >
          <div className="h-36 w-full animate-pulse bg-surface-alt/70" />
          <div className="space-y-3 p-5">
            <div className="h-4 w-20 animate-pulse rounded-full bg-surface-alt" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-surface-alt" />
            <div className="h-3.5 w-full animate-pulse rounded bg-surface-alt" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function LiveClientsGrid() {
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    clientsService
      .listPublic({ limit: 100, sortBy: "name", orderBy: "asc" })
      .then((res) => {
        if (!active) return;
        setClients(res.data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          getApiErrorMessage(err, "Unable to load clients from the server."),
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (loading) {
    return <ClientsGridSkeleton />;
  }

  if (error) {
    return (
      <div
        role="alert"
        className="mx-auto max-w-lg rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-xs"
      >
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
          <BsBuilding className="h-5 w-5" />
        </div>
        <h2 className="text-base font-bold text-secondary">
          Unable to Load Clientele
        </h2>
        <p className="mt-1.5 text-sm text-text-muted">{error}</p>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setError(null);
            setReloadKey((k) => k + 1);
          }}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          <BsArrowClockwise className="h-3.5 w-3.5" />
          Try Again
        </button>
      </div>
    );
  }

  if (clients.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-border bg-white p-10 text-center shadow-xs">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-tint text-primary">
          <BsBuilding className="h-6 w-6" />
        </div>
        <h2 className="text-lg font-bold text-secondary">
          Client Portfolio Updating
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          No active client profiles are published yet. Please check back soon.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {clients.map((client) => {
        const hasMeta = Boolean(client.industry || client.country);
        const cardClass =
          "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(27,36,46,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_16px_32px_-16px_rgba(24,112,184,0.22)]";

        const cardBody = (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-primary via-brand-blue-alt to-accent transition-transform duration-300 group-hover:scale-x-100"
            />

            <div className="relative flex h-36 items-center justify-center border-b border-border/70 bg-gradient-to-b from-white via-white to-surface/65 px-7 py-5">
              {client.logo ? (
                <ProductImage
                  src={client.logo}
                  alt={client.name}
                  width={240}
                  height={120}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-tint to-surface-alt text-lg font-bold tracking-wide text-primary ring-1 ring-primary/15 transition-transform duration-300 group-hover:scale-105">
                  {getInitials(client.name)}
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              {hasMeta ? (
                <div className="mb-2.5 flex flex-wrap items-center gap-2">
                  {client.industry ? (
                    <span className="inline-flex items-center rounded-full bg-primary-tint px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary">
                      {client.industry}
                    </span>
                  ) : null}
                  {client.country ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-text-muted">
                      <BsGeoAlt className="h-3 w-3 shrink-0 text-accent/80" />
                      {client.country}
                    </span>
                  ) : null}
                </div>
              ) : null}

              <h3 className="text-[15px] leading-snug font-bold text-secondary transition-colors group-hover:text-primary">
                {client.name}
              </h3>

              {client.description ? (
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-muted">
                  {client.description}
                </p>
              ) : null}
            </div>
          </>
        );

        const key = client._id || client.id;
        return client.website ? (
          <a
            key={key}
            href={client.website}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cardClass} cursor-pointer focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none`}
          >
            {cardBody}
          </a>
        ) : (
          <article key={key} className={cardClass}>
            {cardBody}
          </article>
        );
      })}
    </div>
  );
}
