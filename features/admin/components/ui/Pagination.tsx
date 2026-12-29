"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@/components/shared/Icons";
import type { PaginationMeta } from "@/services/api-client";

interface PaginationProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
}

export function Pagination({ meta, onPageChange }: PaginationProps) {
  if (meta.total <= 0) return null;
  const start = (meta.page - 1) * meta.limit + 1;
  const end = Math.min(meta.page * meta.limit, meta.total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface/60 px-4 py-3 text-xs text-text-muted">
      <p>
        Showing <span className="font-semibold text-secondary">{start}</span>–
        <span className="font-semibold text-secondary">{end}</span> of{" "}
        <span className="font-semibold text-secondary">{meta.total}</span>
      </p>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(meta.page - 1)}
          disabled={!meta.hasPrevPage && meta.page <= 1}
          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-white px-2.5 py-1.5 font-semibold text-secondary transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeftIcon className="h-3.5 w-3.5" />
          Prev
        </button>
        <span className="px-2 font-medium text-secondary">
          {meta.page} / {Math.max(1, meta.totalPages)}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(meta.page + 1)}
          disabled={!meta.hasNextPage && meta.page >= meta.totalPages}
          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-white px-2.5 py-1.5 font-semibold text-secondary transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-45"
        >
          Next
          <ChevronRightIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
