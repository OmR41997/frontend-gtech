import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <h3 className="text-sm font-bold text-secondary">{title}</h3>
      {description ? (
        <p className="mt-1 max-w-md text-xs text-text-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function LoadingRows({ cols = 5, rows = 4 }: { cols?: number; rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <tr key={rowIdx} className="border-t border-border">
          {Array.from({ length: cols }).map((__, colIdx) => (
            <td key={colIdx} className="px-4 py-3.5">
              <div className="h-4 w-3/4 animate-pulse rounded bg-surface-alt" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export const INPUT_CLASS =
  "w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-secondary placeholder:text-text-muted/70 transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none";

export const LABEL_CLASS =
  "mb-1 block text-xs font-semibold uppercase tracking-[0.05em] text-text-muted";

export function getRecordId(record: { _id?: string; id: string }): string {
  return record._id || record.id;
}
