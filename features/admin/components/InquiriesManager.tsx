"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { PaginationMeta } from "@/services/api-client";
import { getApiErrorMessage } from "@/services/api-error";
import { inquiriesService } from "../services/inquiries.service";
import type { InquiryRecord, InquiryStatus } from "../types/admin.types";
import {
  EditIcon,
  RefreshIcon,
  SearchIcon,
  TrashIcon,
} from "./ui/AdminIcons";
import { ConfirmDialog } from "./ui/ConfirmDialog";
import {
  EmptyState,
  getRecordId,
  INPUT_CLASS,
  LABEL_CLASS,
  LoadingRows,
} from "./ui/EmptyState";
import { Modal } from "./ui/Modal";
import { Pagination } from "./ui/Pagination";
import { StatusBadge } from "./ui/StatusBadge";
import { useToast } from "./ui/Toast";

const INITIAL_META: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
  hasNextPage: false,
  hasPrevPage: false,
};

export function InquiriesManager() {
  const toast = useToast();
  const [items, setItems] = useState<InquiryRecord[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(INITIAL_META);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | "">("");
  const [page, setPage] = useState(1);

  const [viewing, setViewing] = useState<InquiryRecord | null>(null);
  const [editing, setEditing] = useState<InquiryRecord | null>(null);
  const [editStatus, setEditStatus] = useState<InquiryStatus>("pending");
  const [editAddress, setEditAddress] = useState("");
  const [editMessage, setEditMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<InquiryRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  const loadInquiries = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    inquiriesService
      .list({
        page,
        limit: 10,
        search: search.trim() || undefined,
        status: statusFilter || undefined,
        orderBy: "desc",
      })
      .then((result) => {
        if (!active) return;
        setItems(result.data);
        setMeta(result.meta);
      })
      .catch((err) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load inquiries."));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, search, statusFilter, reloadKey, toast]);

  function openEdit(item: InquiryRecord) {
    setEditing(item);
    setEditStatus(item.status);
    setEditAddress(item.address);
    setEditMessage(item.message);
  }

  async function handleQuickStatus(item: InquiryRecord, status: InquiryStatus) {
    try {
      await inquiriesService.update(getRecordId(item), { status });
      toast.success(`Inquiry marked as ${status}.`);
      await loadInquiries();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update inquiry status."));
    }
  }

  async function handleSaveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await inquiriesService.update(getRecordId(editing), {
        status: editStatus,
        address: editAddress.trim(),
        message: editMessage.trim(),
      });
      toast.success("Inquiry updated.");
      setEditing(null);
      await loadInquiries();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update inquiry."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await inquiriesService.remove(getRecordId(deleteTarget));
      toast.success("Inquiry deleted.");
      setDeleteTarget(null);
      await loadInquiries();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete inquiry."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-secondary">Inquiries</h2>
          <p className="text-sm text-text-muted">
            Review customer messages submitted via the website contact form.
          </p>
        </div>
        <button
          type="button"
          onClick={loadInquiries}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-white px-3 py-2 text-xs font-semibold text-secondary hover:bg-surface"
        >
          <RefreshIcon className="h-3.5 w-3.5" />
          Refresh
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
          <div className="relative min-w-[220px] flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name, email, phone, or message..."
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>
          <select
            aria-label="Filter inquiries by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as InquiryStatus | "");
              setPage(1);
            }}
            className={`${INPUT_CLASS} w-auto min-w-[140px]`}
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="resolved">Resolved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              <tr>
                <th className="px-4 py-3">Sender</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Address</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <LoadingRows cols={6} />
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyState
                      title="No inquiries found"
                      description="Customer inquiries submitted from the Contact page will appear here."
                    />
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr
                    key={getRecordId(item)}
                    className="hover:bg-surface/50"
                  >
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setViewing(item)}
                        className="cursor-pointer font-semibold text-primary hover:underline"
                      >
                        {item.name}
                      </button>
                      <p className="font-mono text-[11px] text-text-muted">
                        {item.id}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs text-text-muted">
                      <p>{item.email || "—"}</p>
                      <p>{item.phone || "—"}</p>
                    </td>
                    <td className="max-w-xs px-4 py-3 text-xs text-secondary">
                      <p className="line-clamp-2">{item.message}</p>
                    </td>
                    <td className="max-w-[180px] truncate px-4 py-3 text-xs text-text-muted">
                      {item.address}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Change status for ${item.name}`}
                        value={item.status}
                        onChange={(e) =>
                          handleQuickStatus(
                            item,
                            e.target.value as InquiryStatus,
                          )
                        }
                        className="rounded-md border border-border bg-white px-2 py-1 text-xs font-medium text-secondary focus:border-primary focus:outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="resolved">Resolved</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          aria-label={`Edit inquiry from ${item.name}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-primary-tint hover:text-primary"
                        >
                          <EditIcon className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Delete inquiry from ${item.name}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-rose-50 hover:text-rose-600"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <Pagination meta={meta} onPageChange={setPage} />
      </div>

      {/* View Modal */}
      <Modal
        open={Boolean(viewing)}
        title={viewing?.name ?? "Inquiry"}
        description={viewing?.id}
        onClose={() => setViewing(null)}
        maxWidthClass="max-w-lg"
      >
        {viewing ? (
          <div className="space-y-4 text-sm">
            <StatusBadge value={viewing.status} />
            <dl className="grid grid-cols-1 gap-3 rounded-lg border border-border bg-surface p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-text-muted">Email</dt>
                <dd className="text-secondary">{viewing.email || "—"}</dd>
              </div>
              <div>
                <dt className="font-semibold text-text-muted">Phone</dt>
                <dd className="text-secondary">{viewing.phone || "—"}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-semibold text-text-muted">Address</dt>
                <dd className="text-secondary">{viewing.address}</dd>
              </div>
            </dl>
            <div>
              <p className={LABEL_CLASS}>Message</p>
              <p className="whitespace-pre-wrap rounded-lg border border-border p-3 text-xs leading-relaxed text-secondary">
                {viewing.message}
              </p>
            </div>
          </div>
        ) : null}
      </Modal>

      {/* Edit Modal */}
      <Modal
        open={Boolean(editing)}
        title="Update Inquiry"
        description={editing?.name}
        onClose={() => setEditing(null)}
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div>
            <label htmlFor="inq-status" className={LABEL_CLASS}>
              Status
            </label>
            <select
              id="inq-status"
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value as InquiryStatus)}
              className={INPUT_CLASS}
            >
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div>
            <label htmlFor="inq-address" className={LABEL_CLASS}>
              Address
            </label>
            <input
              id="inq-address"
              required
              value={editAddress}
              onChange={(e) => setEditAddress(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="inq-message" className={LABEL_CLASS}>
              Message
            </label>
            <textarea
              id="inq-message"
              required
              rows={4}
              value={editMessage}
              onChange={(e) => setEditMessage(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div className="flex justify-end gap-2.5 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="cursor-pointer rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-secondary hover:bg-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="cursor-pointer rounded-md bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Inquiry"
        message={`Delete inquiry from "${deleteTarget?.name ?? ""}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
