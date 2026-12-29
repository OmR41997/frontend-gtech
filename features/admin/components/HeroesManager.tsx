"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { PaginationMeta } from "@/services/api-client";
import { getApiErrorMessage } from "@/services/api-error";
import { heroesService } from "../services/heroes.service";
import type {
  HeroPayload,
  HeroRecord,
  HeroTextAlignment,
  RecordStatus,
} from "../types/admin.types";
import {
  EditIcon,
  PlusIcon,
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

interface HeroFormState {
  category: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  textAlignment: HeroTextAlignment;
  order: string;
}

const EMPTY_FORM: HeroFormState = {
  category: "",
  title: "",
  subtitle: "",
  imageUrl: "",
  imageAlt: "",
  ctaLabel: "",
  ctaHref: "",
  textAlignment: "left",
  order: "0",
};

function toFormState(hero: HeroRecord): HeroFormState {
  return {
    category: hero.category ?? "",
    title: hero.title,
    subtitle: hero.subtitle,
    imageUrl: hero.imageUrl,
    imageAlt: hero.imageAlt ?? "",
    ctaLabel: hero.ctaLabel ?? "",
    ctaHref: hero.ctaHref ?? "",
    textAlignment: hero.textAlignment ?? "left",
    order: String(hero.order ?? 0),
  };
}

export function HeroesManager() {
  const toast = useToast();
  const [items, setItems] = useState<HeroRecord[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(INITIAL_META);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RecordStatus | "">("");
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<HeroRecord | null>(null);
  const [form, setForm] = useState<HeroFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<HeroRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const loadHeroes = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    heroesService
      .listAdmin({
        page,
        limit: 10,
        search: search.trim() || undefined,
        status: statusFilter || undefined,
        sortBy: "order",
        orderBy: "asc",
      })
      .then((result) => {
        if (!active) return;
        setItems(result.data);
        setMeta(result.meta);
      })
      .catch((err) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load hero slides."));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, search, statusFilter, reloadKey, toast]);

  function openCreate() {
    setEditing(null);
    setForm({ ...EMPTY_FORM, order: String(meta.total) });
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(hero: HeroRecord) {
    setEditing(hero);
    setForm(toFormState(hero));
    setFormError(null);
    setModalOpen(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.title.trim() || !form.subtitle.trim() || !form.imageUrl.trim()) {
      setFormError("Title, subtitle, and image URL are required.");
      return;
    }

    const parsedOrder = Number(form.order);
    if (!Number.isInteger(parsedOrder) || parsedOrder < 0) {
      setFormError("Display order must be a non-negative integer.");
      return;
    }

    const payload: HeroPayload = {
      category: form.category.trim() || undefined,
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      imageUrl: form.imageUrl.trim(),
      imageAlt: form.imageAlt.trim() || undefined,
      ctaLabel: form.ctaLabel.trim() || undefined,
      ctaHref: form.ctaHref.trim() || undefined,
      textAlignment: form.textAlignment,
      order: parsedOrder,
    };

    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await heroesService.update(getRecordId(editing), payload);
        toast.success("Hero slide updated.");
      } else {
        await heroesService.create(payload);
        toast.success("Hero slide created.");
      }
      setModalOpen(false);
      loadHeroes();
    } catch (err) {
      setFormError(getApiErrorMessage(err, "Unable to save hero slide."));
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(hero: HeroRecord) {
    const nextStatus: RecordStatus =
      hero.status === "active" ? "inactive" : "active";
    try {
      await heroesService.update(getRecordId(hero), { status: nextStatus });
      toast.success(`Slide marked as ${nextStatus}.`);
      loadHeroes();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update slide status."));
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await heroesService.remove(getRecordId(deleteTarget));
      toast.success("Hero slide deleted.");
      setDeleteTarget(null);
      loadHeroes();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete hero slide."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-secondary">Hero Slides</h2>
          <p className="text-sm text-text-muted">
            Manage homepage carousel banners, call-to-action buttons, and order.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadHeroes}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-white px-3 py-2 text-xs font-semibold text-secondary hover:bg-surface"
          >
            <RefreshIcon className="h-3.5 w-3.5" />
            Refresh
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            <PlusIcon className="h-4 w-4" />
            Add Slide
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
              placeholder="Search slides by title or category..."
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as RecordStatus | "");
              setPage(1);
            }}
            className={`${INPUT_CLASS} w-auto min-w-[140px]`}
          >
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Preview</th>
                <th className="px-4 py-3">Slide Content</th>
                <th className="px-4 py-3">CTA</th>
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
                      title="No hero slides found"
                      description="Create your first slide to manage the homepage carousel from the backend."
                      action={
                        <button
                          type="button"
                          onClick={openCreate}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
                        >
                          <PlusIcon className="h-4 w-4" />
                          Create Slide
                        </button>
                      }
                    />
                  </td>
                </tr>
              ) : (
                items.map((hero) => (
                  <tr
                    key={getRecordId(hero)}
                    className="transition-colors hover:bg-surface/50"
                  >
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-text-muted">
                      #{hero.order}
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-12 w-20 overflow-hidden rounded-md border border-border bg-secondary">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={hero.imageUrl}
                          alt={hero.imageAlt || hero.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="max-w-sm px-4 py-3">
                      {hero.category ? (
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">
                          {hero.category}
                        </p>
                      ) : null}
                      <p className="font-semibold text-secondary">
                        {hero.title}
                      </p>
                      <p className="truncate text-xs text-text-muted">
                        {hero.subtitle}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs text-text-muted">
                      {hero.ctaLabel ? (
                        <div>
                          <p className="font-medium text-secondary">
                            {hero.ctaLabel}
                          </p>
                          <p className="truncate text-[11px]">{hero.ctaHref}</p>
                        </div>
                      ) : (
                        <span>—</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleStatus(hero)}
                        title="Click to toggle active/inactive"
                        className="cursor-pointer"
                      >
                        <StatusBadge value={hero.status} />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(hero)}
                          aria-label={`Edit ${hero.title}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted transition-colors hover:bg-primary-tint hover:text-primary"
                        >
                          <EditIcon className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(hero)}
                          aria-label={`Delete ${hero.title}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted transition-colors hover:bg-rose-50 hover:text-rose-600"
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
        title={editing ? "Edit Hero Slide" : "Create Hero Slide"}
        description="Configure banner copy, image URL, call-to-action link, and visibility."
        onClose={() => setModalOpen(false)}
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="hero-category" className={LABEL_CLASS}>
                Category / Eyebrow
              </label>
              <input
                id="hero-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="e.g. Custom Software Development"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="hero-order" className={LABEL_CLASS}>
                Display Order
              </label>
              <input
                id="hero-order"
                type="number"
                min={0}
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label htmlFor="hero-title" className={LABEL_CLASS}>
              Title *
            </label>
            <input
              id="hero-title"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Software Built Around Your Business"
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="hero-subtitle" className={LABEL_CLASS}>
              Subtitle *
            </label>
            <textarea
              id="hero-subtitle"
              required
              rows={2}
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              placeholder="Short supporting value proposition..."
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="hero-image-url" className={LABEL_CLASS}>
                Image URL *
              </label>
              <input
                id="hero-image-url"
                required
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="/assets/images/hero/hero-software.jpg"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="hero-image-alt" className={LABEL_CLASS}>
                Image Alt Text
              </label>
              <input
                id="hero-image-alt"
                value={form.imageAlt}
                onChange={(e) => setForm({ ...form, imageAlt: e.target.value })}
                placeholder="Describe the background image"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          {form.imageUrl.trim() ? (
            <div className="overflow-hidden rounded-lg border border-border bg-secondary">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.imageUrl.trim()}
                alt={form.imageAlt || "Hero preview"}
                className="h-32 w-full object-cover"
              />
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="hero-cta-label" className={LABEL_CLASS}>
                CTA Label
              </label>
              <input
                id="hero-cta-label"
                value={form.ctaLabel}
                onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
                placeholder="Explore Solutions"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="hero-cta-href" className={LABEL_CLASS}>
                CTA Link
              </label>
              <input
                id="hero-cta-href"
                value={form.ctaHref}
                onChange={(e) => setForm({ ...form, ctaHref: e.target.value })}
                placeholder="/products#software"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="hero-text-alignment" className={LABEL_CLASS}>
                Text Alignment
              </label>
              <select
                id="hero-text-alignment"
                value={form.textAlignment}
                onChange={(e) =>
                  setForm({
                    ...form,
                    textAlignment: e.target.value as HeroTextAlignment,
                  })
                }
                className={INPUT_CLASS}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-border pt-4">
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
              {saving ? "Saving..." : editing ? "Save Changes" : "Create Slide"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Hero Slide"
        message={`Are you sure you want to permanently delete "${deleteTarget?.title ?? ""}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
