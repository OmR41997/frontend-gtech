"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { PaginationMeta } from "@/services/api-client";
import { getApiErrorMessage } from "@/services/api-error";
import { testimonialsService } from "../services/testimonials.service";
import type {
  TestimonialPayload,
  TestimonialRecord,
} from "../types/admin.types";
import {
  EditIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  StarIcon,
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
import { useToast } from "./ui/Toast";

const INITIAL_META: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
  hasNextPage: false,
  hasPrevPage: false,
};

interface TestimonialFormState {
  name: string;
  company: string;
  message: string;
  imageUrl: string;
  rating: string;
}

const EMPTY_FORM: TestimonialFormState = {
  name: "",
  company: "",
  message: "",
  imageUrl: "",
  rating: "5",
};

export function TestimonialsManager() {
  const toast = useToast();
  const [items, setItems] = useState<TestimonialRecord[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(INITIAL_META);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState<number | "">("");
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TestimonialRecord | null>(null);
  const [form, setForm] = useState<TestimonialFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<TestimonialRecord | null>(
    null,
  );
  const [deleting, setDeleting] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  const loadTestimonials = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    testimonialsService
      .list({
        page,
        limit: 10,
        search: search.trim() || undefined,
        rating: ratingFilter || undefined,
        orderBy: "desc",
      })
      .then((result) => {
        if (!active) return;
        setItems(result.data);
        setMeta(result.meta);
      })
      .catch((err) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load testimonials."));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, search, ratingFilter, reloadKey, toast]);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(item: TestimonialRecord) {
    setEditing(item);
    setForm({
      name: item.name,
      company: item.company ?? "",
      message: item.message,
      imageUrl: item.imageUrl ?? "",
      rating: item.rating ? String(item.rating) : "5",
    });
    setFormError(null);
    setModalOpen(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setFormError("Author name and message are required.");
      return;
    }

    const parsedRating = form.rating ? Number(form.rating) : undefined;
    const payload: TestimonialPayload = {
      name: form.name.trim(),
      company: form.company.trim() || undefined,
      message: form.message.trim(),
      imageUrl: form.imageUrl.trim() || undefined,
      rating: parsedRating,
    };

    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await testimonialsService.update(getRecordId(editing), payload);
        toast.success("Testimonial updated.");
      } else {
        await testimonialsService.create(payload);
        toast.success("Testimonial created.");
      }
      setModalOpen(false);
      await loadTestimonials();
    } catch (err) {
      setFormError(getApiErrorMessage(err, "Failed to save testimonial."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await testimonialsService.remove(getRecordId(deleteTarget));
      toast.success("Testimonial deleted.");
      setDeleteTarget(null);
      await loadTestimonials();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete testimonial."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-secondary">Testimonials</h2>
          <p className="text-sm text-text-muted">
            Add and curate verified customer feedback displayed on the website.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadTestimonials}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-white px-3 py-2 text-xs font-semibold text-secondary hover:bg-surface"
          >
            <RefreshIcon className="h-3.5 w-3.5" />
            Refresh
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
          >
            <PlusIcon className="h-4 w-4" />
            Add Testimonial
          </button>
        </div>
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
              placeholder="Search by author, company, or quote..."
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>
          <select
            aria-label="Filter by rating"
            value={ratingFilter}
            onChange={(e) => {
              setRatingFilter(e.target.value ? Number(e.target.value) : "");
              setPage(1);
            }}
            className={`${INPUT_CLASS} w-auto min-w-[140px]`}
          >
            <option value="">All ratings</option>
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r} Star{r === 1 ? "" : "s"}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              <tr>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3">Quote</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <LoadingRows cols={4} />
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={4}>
                    <EmptyState
                      title="No testimonials yet"
                      description="Add client-approved reviews to showcase social proof on the site."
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
                      <div className="flex items-center gap-3">
                        {item.imageUrl ? (
                          <div className="flex h-10 min-w-10 max-w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white px-1.5 py-1">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="h-full w-auto max-w-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-xs font-bold text-primary uppercase">
                            {item.name.slice(0, 1)}
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-secondary">
                            {item.name}
                          </p>
                          <p className="text-xs text-text-muted">
                            {item.company || "—"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="max-w-md px-4 py-3 text-xs leading-relaxed text-text-muted">
                      <p className="line-clamp-2">&ldquo;{item.message}&rdquo;</p>
                    </td>
                    <td className="px-4 py-3">
                      {item.rating ? (
                        <div
                          className="inline-flex items-center gap-0.5 text-amber-500"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <StarIcon
                              key={idx}
                              filled={idx < (item.rating ?? 0)}
                              className="h-3.5 w-3.5"
                            />
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-text-muted">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          aria-label={`Edit testimonial from ${item.name}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-primary-tint hover:text-primary"
                        >
                          <EditIcon className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Delete testimonial from ${item.name}`}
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

      <Modal
        open={modalOpen}
        title={editing ? "Edit Testimonial" : "Add Testimonial"}
        onClose={() => setModalOpen(false)}
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {formError ? (
            <div
              role="alert"
              className="rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
            >
              {formError}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="tst-name" className={LABEL_CLASS}>
                Client Name *
              </label>
              <input
                id="tst-name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Amit Verma"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="tst-company" className={LABEL_CLASS}>
                Company / Role
              </label>
              <input
                id="tst-company"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Tech Corp Pvt. Ltd."
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="tst-rating" className={LABEL_CLASS}>
                Rating (1–5)
              </label>
              <select
                id="tst-rating"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
                className={INPUT_CLASS}
              >
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
            <div>
              <label htmlFor="tst-image" className={LABEL_CLASS}>
                Logo / Avatar URL (optional)
              </label>
              <input
                id="tst-image"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="https://example.com/logo.png"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          {form.imageUrl.trim() ? (
            <div className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3">
              <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-white p-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={form.imageUrl.trim()}
                  alt={form.name || "Preview"}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <span className="text-xs text-text-muted">Image preview (uncropped fit)</span>
            </div>
          ) : null}

          <div>
            <label htmlFor="tst-message" className={LABEL_CLASS}>
              Testimonial Message *
            </label>
            <textarea
              id="tst-message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share the client's verified feedback..."
              className={INPUT_CLASS}
            />
          </div>

          <div className="flex justify-end gap-2.5 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="cursor-pointer rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-secondary hover:bg-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="cursor-pointer rounded-md bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editing
                  ? "Save Changes"
                  : "Add Testimonial"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Testimonial"
        message={`Delete testimonial from "${deleteTarget?.name ?? ""}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
