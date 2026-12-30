"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { ChevronDownIcon } from "@/components/shared/Icons";
import { getApiErrorMessage } from "@/services/api-error";
import { productsService } from "../services/products.service";
import type {
  CategoryPayload,
  CategoryRecord,
  CategoryTreeNode,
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
import { StatusBadge } from "./ui/StatusBadge";
import { useToast } from "./ui/Toast";

const FILTER_SELECT_CLASS =
  "w-full appearance-none rounded-md border border-border bg-white py-2 pr-8 pl-3 text-sm font-medium text-secondary transition-colors hover:border-primary/40 focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none sm:w-44";

export interface FlatCategoryOption {
  id: string;
  label: string;
  depth: number;
  node: CategoryTreeNode;
  parentName: string | null;
}

export function flattenCategoryTree(
  nodes: CategoryTreeNode[],
  options?: { excludeSubtreeOf?: string; depth?: number; parentName?: string | null },
): FlatCategoryOption[] {
  const depth = options?.depth ?? 0;
  const excludeId = options?.excludeSubtreeOf;
  const parentName = options?.parentName ?? null;
  const result: FlatCategoryOption[] = [];

  for (const node of nodes) {
    const nodeId = getRecordId(node);
    if (excludeId && nodeId === excludeId) {
      continue;
    }
    const prefix = depth > 0 ? `${"— ".repeat(depth)}` : "";
    result.push({
      id: nodeId,
      label: `${prefix}${node.name}`,
      depth,
      node,
      parentName,
    });
    if (node.children?.length) {
      result.push(
        ...flattenCategoryTree(node.children, {
          excludeSubtreeOf: excludeId,
          depth: depth + 1,
          parentName: node.name,
        }),
      );
    }
  }
  return result;
}

interface CategoryFormState {
  name: string;
  parentId: string;
  description: string;
  imageUrl: string;
  order: string;
}

const EMPTY_FORM: CategoryFormState = {
  name: "",
  parentId: "",
  description: "",
  imageUrl: "",
  order: "0",
};

interface CategoriesManagerProps {
  onCategoriesChange?: () => void;
}

export function CategoriesManager({
  onCategoriesChange,
}: CategoriesManagerProps) {
  const toast = useToast();
  const [tree, setTree] = useState<CategoryTreeNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RecordStatus | "">("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CategoryRecord | null>(null);
  const [form, setForm] = useState<CategoryFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<CategoryRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const loadCategories = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    productsService
      .getCategoryTreeAdmin()
      .then((nodes) => {
        if (!active) return;
        setTree(Array.isArray(nodes) ? nodes : []);
      })
      .catch((err) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load categories."));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey, toast]);

  const flatRows = useMemo(() => flattenCategoryTree(tree), [tree]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return flatRows.filter((row) => {
      if (statusFilter && row.node.status !== statusFilter) return false;
      if (!q) return true;
      return (
        row.node.name.toLowerCase().includes(q) ||
        row.node.slug.toLowerCase().includes(q) ||
        (row.node.description ?? "").toLowerCase().includes(q) ||
        (row.parentName ?? "").toLowerCase().includes(q)
      );
    });
  }, [flatRows, search, statusFilter]);

  const parentOptions = useMemo(
    () =>
      flattenCategoryTree(tree, {
        excludeSubtreeOf: editing ? getRecordId(editing) : undefined,
      }),
    [tree, editing],
  );

  function openCreate(defaultParentId = "") {
    setEditing(null);
    setForm({
      ...EMPTY_FORM,
      parentId: defaultParentId,
      order: String(flatRows.length),
    });
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(category: CategoryRecord) {
    setEditing(category);
    const parentVal =
      typeof category.parentId === "string"
        ? category.parentId
        : category.parentId
          ? getRecordId(category.parentId)
          : "";
    setForm({
      name: category.name,
      parentId: parentVal,
      description: category.description ?? "",
      imageUrl: category.imageUrl ?? "",
      order: String(category.order ?? 0),
    });
    setFormError(null);
    setModalOpen(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim()) {
      setFormError("Category name is required.");
      return;
    }

    const parsedOrder = Number(form.order);
    if (!Number.isInteger(parsedOrder) || parsedOrder < 0) {
      setFormError("Display order must be a non-negative integer.");
      return;
    }

    const payload: CategoryPayload = {
      name: form.name.trim(),
      parentId: form.parentId ? form.parentId : editing ? null : undefined,
      description: form.description.trim() || undefined,
      imageUrl: form.imageUrl.trim() || undefined,
      order: parsedOrder,
    };

    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await productsService.updateCategory(getRecordId(editing), payload);
        toast.success("Category updated.");
      } else {
        await productsService.createCategory(payload);
        toast.success("Category created.");
      }
      setModalOpen(false);
      loadCategories();
      onCategoriesChange?.();
    } catch (err) {
      setFormError(getApiErrorMessage(err, "Unable to save category."));
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(category: CategoryRecord) {
    const nextStatus: RecordStatus =
      category.status === "active" ? "inactive" : "active";
    try {
      await productsService.updateCategory(getRecordId(category), {
        status: nextStatus,
      });
      toast.success(`Category marked as ${nextStatus}.`);
      loadCategories();
      onCategoriesChange?.();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update category status."));
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await productsService.removeCategory(getRecordId(deleteTarget));
      toast.success("Category deleted.");
      setDeleteTarget(null);
      loadCategories();
      onCategoriesChange?.();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete category."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <div className="flex flex-col gap-3 border-b border-border bg-surface/30 p-4 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search categories by name, parent, or description..."
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="relative">
              <select
                aria-label="Filter categories by status"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as RecordStatus | "")
                }
                className={FILTER_SELECT_CLASS}
              >
                <option value="">All statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-text-muted" />
            </div>
            <button
              type="button"
              onClick={loadCategories}
              title="Refresh categories"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-white px-3 py-2 text-xs font-semibold text-secondary hover:bg-surface"
            >
              <RefreshIcon className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => openCreate()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              <PlusIcon className="h-4 w-4" />
              Add Category
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              <tr>
                <th className="px-4 py-3">Category Hierarchy</th>
                <th className="px-4 py-3">Parent</th>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <LoadingRows cols={5} />
              ) : filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <EmptyState
                      title="No categories found"
                      description="Create root categories and nested sub-categories to organize your products."
                    />
                  </td>
                </tr>
              ) : (
                filteredRows.map(({ id, depth, node, parentName }) => (
                  <tr key={id} className="hover:bg-surface/50">
                    <td className="px-4 py-3">
                      <div
                        className="flex items-center gap-3"
                        style={{ paddingLeft: `${depth * 24}px` }}
                      >
                        {depth > 0 ? (
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-text-muted/70"
                          >
                            └─
                          </span>
                        ) : null}
                        {node.imageUrl ? (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white p-1">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={node.imageUrl}
                              alt={node.name}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-[11px] font-bold text-primary uppercase">
                            {node.name.slice(0, 2)}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate font-semibold text-secondary">
                              {node.name}
                            </p>
                            {node.children?.length > 0 ? (
                              <span className="rounded-full bg-surface-alt px-2 py-0.5 text-[10px] font-semibold text-text-muted">
                                {node.children.length}{" "}
                                {node.children.length === 1 ? "child" : "children"}
                              </span>
                            ) : null}
                          </div>
                          <p className="truncate font-mono text-[11px] text-text-muted">
                            /{node.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {parentName ? (
                        <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-medium text-secondary">
                          {parentName}
                        </span>
                      ) : (
                        <span className="text-text-muted">Root</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs font-medium tabular-nums text-secondary">
                      {node.order}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleStatus(node)}
                        title="Click to toggle active/inactive"
                        className="cursor-pointer"
                      >
                        <StatusBadge value={node.status} />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openCreate(id)}
                          title={`Add child category under ${node.name}`}
                          aria-label={`Add sub-category under ${node.name}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-primary-tint hover:text-primary"
                        >
                          <PlusIcon className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(node)}
                          aria-label={`Edit category ${node.name}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-primary-tint hover:text-primary"
                        >
                          <EditIcon className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(node)}
                          aria-label={`Delete category ${node.name}`}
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
      </div>

      <Modal
        open={modalOpen}
        title={editing ? `Edit Category: ${editing.name}` : "Add Category"}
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

          <div>
            <label htmlFor="cat-name" className={LABEL_CLASS}>
              Category Name *
            </label>
            <input
              id="cat-name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. CCTV Cameras"
              className={INPUT_CLASS}
            />
            <p className="mt-1 text-[11px] text-text-muted">
              URL slug is automatically generated from the category name.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cat-parent" className={LABEL_CLASS}>
                Parent Category
              </label>
              <select
                id="cat-parent"
                value={form.parentId}
                onChange={(e) => setForm({ ...form, parentId: e.target.value })}
                className={INPUT_CLASS}
              >
                <option value="">None (Root Category)</option>
                {parentOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="cat-order" className={LABEL_CLASS}>
                Display Order
              </label>
              <input
                id="cat-order"
                type="number"
                min={0}
                step={1}
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label htmlFor="cat-image" className={LABEL_CLASS}>
              Image URL / Asset Path (optional)
            </label>
            <input
              id="cat-image"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="/assets/images/categories/..."
              className={INPUT_CLASS}
            />
          </div>

          {form.imageUrl.trim() ? (
            <div className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3">
              <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-white p-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={form.imageUrl.trim()}
                  alt={form.name || "Category preview"}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <span className="text-xs text-text-muted">Image preview</span>
            </div>
          ) : null}

          <div>
            <label htmlFor="cat-desc" className={LABEL_CLASS}>
              Description (optional)
            </label>
            <textarea
              id="cat-desc"
              rows={2}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Short description of this category..."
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
                  : "Add Category"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Category"
        message={`Delete category "${deleteTarget?.name ?? ""}"? Deletion is blocked if it still has child categories or assigned products.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
