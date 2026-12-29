"use client";

import { useCallback, useEffect, useState } from "react";
import type { PaginationMeta } from "@/services/api-client";
import { getApiErrorMessage } from "@/services/api-error";
import { settingsService } from "../../services/settings.service";
import type { PartyRecord } from "../../types/admin.types";
import { RefreshIcon, SearchIcon } from "../ui/AdminIcons";
import {
  EmptyState,
  getRecordId,
  INPUT_CLASS,
  LoadingRows,
} from "../ui/EmptyState";
import { Pagination } from "../ui/Pagination";
import { StatusBadge } from "../ui/StatusBadge";
import { useToast } from "../ui/Toast";

const INITIAL_META: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
  hasNextPage: false,
  hasPrevPage: false,
};

export function PartiesTab() {
  const toast = useToast();
  const [items, setItems] = useState<PartyRecord[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(INITIAL_META);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [reloadKey, setReloadKey] = useState(0);

  const loadParties = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    settingsService
      .listParties({
        page,
        limit: 10,
        search: search.trim() || undefined,
      })
      .then((result) => {
        if (!active) return;
        setItems(result.data);
        setMeta(result.meta);
      })
      .catch((err) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load parties."));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, search, reloadKey, toast]);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
        <div className="relative min-w-[220px] flex-1">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search parties by name or ID..."
            className={`${INPUT_CLASS} pl-9`}
          />
        </div>
        <button
          type="button"
          onClick={loadParties}
          aria-label="Refresh parties"
          className="cursor-pointer rounded-md border border-border bg-white p-2 text-secondary hover:bg-surface"
        >
          <RefreshIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Public ID</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <LoadingRows cols={4} />
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={4}>
                  <EmptyState title="No parties found" />
                </td>
              </tr>
            ) : (
              items.map((party) => (
                <tr key={getRecordId(party)} className="hover:bg-surface/50">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-secondary">
                      {party.displayName || party.legalName || "—"}
                    </p>
                    {party.legalName &&
                    party.legalName !== party.displayName ? (
                      <p className="text-xs text-text-muted">
                        {party.legalName}
                      </p>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-text-muted">
                    {party.id}
                  </td>
                  <td className="px-4 py-3 text-xs text-secondary">
                    {party.type || "—"}
                  </td>
                  <td className="px-4 py-3">
                    {party.status ? (
                      <StatusBadge value={party.status} />
                    ) : (
                      <span className="text-xs text-text-muted">—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <Pagination meta={meta} onPageChange={setPage} />
    </div>
  );
}
