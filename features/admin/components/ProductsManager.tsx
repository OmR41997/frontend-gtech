"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { ChevronDownIcon } from "@/components/shared/Icons";
import type { PaginationMeta } from "@/services/api-client";
import { getApiErrorMessage } from "@/services/api-error";
import { productsService } from "../services/products.service";
import type {
  CategoryTreeNode,
  ProductCategory,
  ProductPayload,
  ProductRecord,
  ProductVariantPayload,
  RecordStatus,
  SoftwarePlatform,
} from "../types/admin.types";
import {
  CategoriesManager,
  flattenCategoryTree,
} from "./CategoriesManager";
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
import { StatusBadge } from "./ui/StatusBadge";
import { useToast } from "./ui/Toast";

const FILTER_SELECT_CLASS =
  "w-full appearance-none rounded-md border border-border bg-white py-2 pr-8 pl-3 text-sm font-medium text-secondary transition-colors hover:border-primary/40 focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none sm:w-44";

const INITIAL_META: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
  hasNextPage: false,
  hasPrevPage: false,
};

const PLATFORM_OPTIONS: { value: SoftwarePlatform; label: string }[] = [
  { value: "desktop", label: "Desktop" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "cloud", label: "Cloud" },
];

interface VariantFormRow {
  name: string;
  sku: string;
  imageUrl: string;
  specsText: string;
}

interface ProductFormState {
  category: ProductCategory;
  subCategory: string;
  categoryId: string;
  name: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  featuresText: string;
  note: string;
  isFeatured: boolean;
  order: string;
  // Software-specific
  version: string;
  platforms: SoftwarePlatform[];
  downloadUrl: string;
  demoUrl: string;
  systemRequirementsText: string;
  // Hardware-specific
  brand: string;
  warranty: string;
  variants: VariantFormRow[];
}

const EMPTY_VARIANT: VariantFormRow = {
  name: "",
  sku: "",
  imageUrl: "",
  specsText: "",
};

const EMPTY_FORM: ProductFormState = {
  category: "hardware",
  subCategory: "",
  categoryId: "",
  name: "",
  imageUrl: "",
  imageAlt: "",
  summary: "",
  featuresText: "",
  note: "",
  isFeatured: false,
  order: "0",
  version: "",
  platforms: [],
  downloadUrl: "",
  demoUrl: "",
  systemRequirementsText: "",
  brand: "",
  warranty: "",
  variants: [],
};

interface SubCategoryChoice {
  id: string;
  name: string;
  slug: string;
  parentPath: string;
  rootName: string;
  rootSlug: string;
}

function collectSubCategoryChoices(
  nodes: CategoryTreeNode[],
  ancestors: { name: string; slug: string }[] = [],
): SubCategoryChoice[] {
  const result: SubCategoryChoice[] = [];
  for (const node of nodes) {
    const id = getRecordId(node);
    if (ancestors.length > 0) {
      const root = ancestors[0];
      result.push({
        id,
        name: node.name,
        slug: node.slug,
        parentPath: ancestors.map((a) => a.name).join(" → "),
        rootName: root.name,
        rootSlug: root.slug.toLowerCase(),
      });
    }
    if (node.children?.length) {
      result.push(
        ...collectSubCategoryChoices(node.children, [
          ...ancestors,
          { name: node.name, slug: node.slug },
        ]),
      );
    }
  }
  return result;
}

function splitLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function toFormState(product: ProductRecord): ProductFormState {
  const resolvedCategoryId =
    typeof product.categoryId === "string"
      ? product.categoryId
      : product.categoryId
        ? getRecordId(product.categoryId)
        : "";
  return {
    category: product.category,
    subCategory: product.subCategory ?? "",
    categoryId: resolvedCategoryId,
    name: product.name,
    imageUrl: product.imageUrl,
    imageAlt: product.imageAlt ?? "",
    summary: product.summary,
    featuresText: (product.features ?? []).join("\n"),
    note: product.note ?? "",
    isFeatured: Boolean(product.isFeatured),
    order: String(product.order ?? 0),
    version: product.version ?? "",
    platforms: product.platforms ?? [],
    downloadUrl: product.downloadUrl ?? "",
    demoUrl: product.demoUrl ?? "",
    systemRequirementsText: (product.systemRequirements ?? []).join("\n"),
    brand: product.brand ?? "",
    warranty: product.warranty ?? "",
    variants: (product.variants ?? []).map((v) => ({
      name: v.name,
      sku: v.sku ?? "",
      imageUrl: v.imageUrl,
      specsText: (v.specs ?? []).join("\n"),
    })),
  };
}

export function ProductsManager() {
  const toast = useToast();
  const [activeTab, setActiveTab] = useState<"products" | "categories">(
    "products",
  );
  const [categoryTree, setCategoryTree] = useState<CategoryTreeNode[]>([]);
  const [categoryReloadKey, setCategoryReloadKey] = useState(0);
  const [categoryNodeFilter, setCategoryNodeFilter] = useState("");
  const [items, setItems] = useState<ProductRecord[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(INITIAL_META);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | "">(
    "",
  );
  const [statusFilter, setStatusFilter] = useState<RecordStatus | "">("");
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProductRecord | null>(null);
  const [form, setForm] = useState<ProductFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<ProductRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const loadProducts = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  const refreshCategoryTree = useCallback(() => {
    setCategoryReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    productsService
      .getCategoryTreeAdmin()
      .then((nodes) => {
        if (active) setCategoryTree(Array.isArray(nodes) ? nodes : []);
      })
      .catch(() => {
        // Non-blocking: category tree dropdown simply stays empty if unavailable
      });
    return () => {
      active = false;
    };
  }, [categoryReloadKey]);

  const categoryOptions = useMemo(
    () => flattenCategoryTree(categoryTree),
    [categoryTree],
  );

  const categoryNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const opt of categoryOptions) {
      map.set(opt.id, opt.node.name);
      if (opt.node._id) map.set(opt.node._id, opt.node.name);
      if (opt.node.id) map.set(opt.node.id, opt.node.name);
    }
    return map;
  }, [categoryOptions]);

  const subCategoryChoices = useMemo(
    () => collectSubCategoryChoices(categoryTree),
    [categoryTree],
  );

  const groupedSubCategories = useMemo(() => {
    const groups = new Map<string, SubCategoryChoice[]>();
    for (const choice of subCategoryChoices) {
      const list = groups.get(choice.parentPath) ?? [];
      list.push(choice);
      groups.set(choice.parentPath, list);
    }
    return Array.from(groups.entries()).sort(([a], [b]) => {
      const aHw = a.toLowerCase().startsWith("hardware") ? 0 : 1;
      const bHw = b.toLowerCase().startsWith("hardware") ? 0 : 1;
      return aHw - bHw;
    });
  }, [subCategoryChoices]);

  const selectedSubCategory = useMemo(
    () =>
      subCategoryChoices.find((choice) => choice.id === form.categoryId) ??
      null,
    [subCategoryChoices, form.categoryId],
  );

  useEffect(() => {
    let active = true;
    productsService
      .listAdmin({
        page,
        limit: 10,
        search: search.trim() || undefined,
        category: categoryFilter || undefined,
        categoryId: categoryNodeFilter || undefined,
        status: statusFilter || undefined,
        sortBy: "category",
        orderBy: "asc",
      })
      .then((result) => {
        if (!active) return;
        setItems(result.data);
        setMeta(result.meta);
      })
      .catch((err) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load products."));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, search, categoryFilter, categoryNodeFilter, statusFilter, reloadKey, toast]);

  function openCreate(defaultCategory: ProductCategory = "hardware") {
    setEditing(null);
    setForm({
      ...EMPTY_FORM,
      category: defaultCategory,
      order: String(meta.total),
    });
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(product: ProductRecord) {
    setEditing(product);
    const nextForm = toFormState(product);
    if (!nextForm.categoryId && nextForm.subCategory) {
      const matched = subCategoryChoices.find(
        (choice) =>
          choice.name.toLowerCase() === nextForm.subCategory.toLowerCase() &&
          choice.rootSlug === nextForm.category,
      );
      if (matched) {
        nextForm.categoryId = matched.id;
      }
    }
    setForm(nextForm);
    setFormError(null);
    setModalOpen(true);
  }

  function handleSubCategoryChange(categoryId: string) {
    const choice = subCategoryChoices.find((c) => c.id === categoryId);
    if (!choice) {
      setForm((prev) => ({ ...prev, categoryId: "", subCategory: "" }));
      return;
    }
    const derivedType: ProductCategory =
      choice.rootSlug === "hardware" ? "hardware" : "software";
    setForm((prev) => ({
      ...prev,
      categoryId: choice.id,
      subCategory: choice.name,
      category: derivedType,
    }));
  }

  function togglePlatform(platform: SoftwarePlatform) {
    setForm((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter((p) => p !== platform)
        : [...prev.platforms, platform],
    }));
  }

  function addVariant() {
    setForm((prev) => ({
      ...prev,
      variants: [...prev.variants, { ...EMPTY_VARIANT }],
    }));
  }

  function updateVariant(
    index: number,
    field: keyof VariantFormRow,
    value: string,
  ) {
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.map((row, idx) =>
        idx === index ? { ...row, [field]: value } : row,
      ),
    }));
  }

  function removeVariant(index: number) {
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, idx) => idx !== index),
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (subCategoryChoices.length > 0 && !form.categoryId) {
      setFormError("Please select a sub-category.");
      return;
    }
    if (!form.name.trim() || !form.summary.trim() || !form.imageUrl.trim()) {
      setFormError("Name, summary, and image URL are required.");
      return;
    }

    const parsedOrder = Number(form.order);
    if (!Number.isInteger(parsedOrder) || parsedOrder < 0) {
      setFormError("Display order must be a non-negative integer.");
      return;
    }

    const payload: ProductPayload = {
      category: form.category,
      subCategory: form.subCategory.trim() || undefined,
      categoryId: form.categoryId ? form.categoryId : editing ? null : undefined,
      name: form.name.trim(),
      imageUrl: form.imageUrl.trim(),
      imageAlt: form.imageAlt.trim() || undefined,
      summary: form.summary.trim(),
      features: splitLines(form.featuresText),
      note: form.note.trim() || undefined,
      isFeatured: form.isFeatured,
      order: parsedOrder,
    };

    if (form.category === "software") {
      payload.version = form.version.trim() || undefined;
      payload.platforms = form.platforms;
      payload.downloadUrl = form.downloadUrl.trim() || undefined;
      payload.demoUrl = form.demoUrl.trim() || undefined;
      payload.systemRequirements = splitLines(form.systemRequirementsText);
    } else {
      const sanitizedVariants: ProductVariantPayload[] = [];
      for (let i = 0; i < form.variants.length; i++) {
        const row = form.variants[i];
        if (!row.name.trim() || !row.imageUrl.trim()) {
          setFormError(
            `Variant #${i + 1} requires both a model name and an image URL.`,
          );
          return;
        }
        sanitizedVariants.push({
          name: row.name.trim(),
          sku: row.sku.trim() || undefined,
          imageUrl: row.imageUrl.trim(),
          specs: splitLines(row.specsText),
        });
      }
      payload.brand = form.brand.trim() || undefined;
      payload.warranty = form.warranty.trim() || undefined;
      payload.variants = sanitizedVariants;
    }

    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await productsService.update(getRecordId(editing), payload);
        toast.success("Product updated.");
      } else {
        await productsService.create(payload);
        toast.success("Product created.");
      }
      setModalOpen(false);
      loadProducts();
    } catch (err) {
      setFormError(getApiErrorMessage(err, "Unable to save product."));
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(product: ProductRecord) {
    const nextStatus: RecordStatus =
      product.status === "active" ? "inactive" : "active";
    try {
      await productsService.update(getRecordId(product), {
        status: nextStatus,
      });
      toast.success(`Product marked as ${nextStatus}.`);
      loadProducts();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update product status."));
    }
  }

  async function toggleFeatured(product: ProductRecord) {
    const nextFeatured = !product.isFeatured;
    try {
      await productsService.update(getRecordId(product), {
        isFeatured: nextFeatured,
      });
      toast.success(
        nextFeatured
          ? "Product marked as featured."
          : "Product removed from featured.",
      );
      loadProducts();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update featured flag."));
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await productsService.remove(getRecordId(deleteTarget));
      toast.success("Product deleted.");
      setDeleteTarget(null);
      loadProducts();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete product."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-secondary">Products</h2>
          <p className="text-sm text-text-muted">
            Manage both hardware and software products, variants, and homepage
            visibility.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {activeTab === "products" ? (
            <>
              <button
                type="button"
                onClick={loadProducts}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-white px-3 py-2 text-xs font-semibold text-secondary hover:bg-surface"
              >
                <RefreshIcon className="h-3.5 w-3.5" />
                Refresh
              </button>
              <button
                type="button"
                onClick={() => openCreate()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                <PlusIcon className="h-4 w-4" />
                Add Product
              </button>
            </>
          ) : null}
        </div>
      </div>

      {/* Tabs */}
      <div className="inline-flex rounded-lg border border-border bg-white p-1">
        <button
          type="button"
          onClick={() => setActiveTab("products")}
          className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
            activeTab === "products"
              ? "bg-primary text-white"
              : "text-text-muted hover:text-secondary"
          }`}
        >
          Products ({meta.total})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("categories")}
          className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
            activeTab === "categories"
              ? "bg-primary text-white"
              : "text-text-muted hover:text-secondary"
          }`}
        >
          Categories ({categoryOptions.length})
        </button>
      </div>

      {activeTab === "categories" ? (
        <CategoriesManager onCategoriesChange={refreshCategoryTree} />
      ) : (
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <div className="flex flex-col gap-3 border-b border-border bg-surface/30 p-4 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name, slug, brand, or variant..."
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-3 sm:flex sm:items-center">
            <div className="relative">
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value as ProductCategory | "");
                  setPage(1);
                }}
                className={FILTER_SELECT_CLASS}
              >
                <option value="">All categories</option>
                <option value="hardware">Hardware</option>
                <option value="software">Software</option>
              </select>
              <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-text-muted" />
            </div>
            {categoryOptions.length > 0 ? (
              <div className="relative">
                <select
                  aria-label="Filter by category hierarchy"
                  value={categoryNodeFilter}
                  onChange={(e) => {
                    setCategoryNodeFilter(e.target.value);
                    setPage(1);
                  }}
                  className={FILTER_SELECT_CLASS}
                >
                  <option value="">All tree categories</option>
                  {categoryOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-text-muted" />
              </div>
            ) : null}
            <div className="relative">
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as RecordStatus | "");
                  setPage(1);
                }}
                className={FILTER_SELECT_CLASS}
              >
                <option value="">All statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-text-muted" />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Preview</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Details</th>
                <th className="px-4 py-3 text-center">Featured</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <LoadingRows cols={8} />
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <EmptyState
                      title="No products found"
                      description="Add hardware or software products to power your public catalog and homepage sections."
                      action={
                        <button
                          type="button"
                          onClick={() => openCreate()}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
                        >
                          <PlusIcon className="h-4 w-4" />
                          Add Product
                        </button>
                      }
                    />
                  </td>
                </tr>
              ) : (
                items.map((product) => (
                  <tr
                    key={getRecordId(product)}
                    className="transition-colors hover:bg-surface/50"
                  >
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-text-muted">
                      #{product.order}
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-12 w-16 overflow-hidden rounded-md border border-border bg-surface">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.imageUrl}
                          alt={product.imageAlt || product.name}
                          className={`h-full w-full ${
                            product.category === "hardware"
                              ? "object-contain p-1"
                              : "object-cover"
                          }`}
                        />
                      </div>
                    </td>
                    <td className="max-w-xs px-4 py-3">
                      {product.subCategory ? (
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                          {product.subCategory}
                        </p>
                      ) : null}
                      <p className="font-semibold text-secondary">
                        {product.name}
                      </p>
                      <p className="truncate font-mono text-[11px] text-text-muted">
                        /{product.slug}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge value={product.category} />
                      {product.categoryId ? (
                        <p className="mt-1 truncate text-[11px] font-medium text-text-muted">
                          {typeof product.categoryId === "object"
                            ? product.categoryId.name
                            : categoryNameById.get(product.categoryId) || "Linked"}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-xs text-text-muted">
                      {product.category === "software" ? (
                        <div className="space-y-0.5">
                          <p>
                            Version:{" "}
                            <span className="font-medium text-secondary">
                              {product.version || "—"}
                            </span>
                          </p>
                          <p className="capitalize">
                            {product.platforms?.length
                              ? product.platforms.join(", ")
                              : "—"}
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-0.5">
                          <p>
                            Brand:{" "}
                            <span className="font-medium text-secondary">
                              {product.brand || "—"}
                            </span>
                          </p>
                          <p>
                            {product.variants?.length ?? 0}{" "}
                            {product.variants?.length === 1
                              ? "variant"
                              : "variants"}
                          </p>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        type="button"
                        onClick={() => toggleFeatured(product)}
                        title={
                          product.isFeatured
                            ? "Remove from featured"
                            : "Mark as featured"
                        }
                        aria-label={`Toggle featured for ${product.name}`}
                        className={`inline-flex cursor-pointer items-center justify-center rounded-md p-1.5 transition-colors ${
                          product.isFeatured
                            ? "text-amber-500 hover:bg-amber-50"
                            : "text-slate-300 hover:bg-surface hover:text-amber-400"
                        }`}
                      >
                        <StarIcon
                          filled={product.isFeatured}
                          className="h-4.5 w-4.5"
                        />
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleStatus(product)}
                        title="Click to toggle active/inactive"
                        className="cursor-pointer"
                      >
                        <StatusBadge value={product.status} />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(product)}
                          aria-label={`Edit ${product.name}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted transition-colors hover:bg-primary-tint hover:text-primary"
                        >
                          <EditIcon className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          aria-label={`Delete ${product.name}`}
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
      )}

      <Modal
        open={modalOpen}
        title={
          editing
            ? `Edit ${form.category === "hardware" ? "Hardware" : "Software"} Product`
            : `Create ${form.category === "hardware" ? "Hardware" : "Software"} Product`
        }
        description="Differentiate between hardware and software products. Only fields for the selected category are saved."
        onClose={() => setModalOpen(false)}
        maxWidthClass="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          {formError ? (
            <div
              role="alert"
              className="rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
            >
              {formError}
            </div>
          ) : null}

          {/* Direct Sub-category Picker (auto-fetches Parent Category) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="product-category-id" className={LABEL_CLASS}>
                Sub-category *
              </label>
              <select
                id="product-category-id"
                required={subCategoryChoices.length > 0}
                value={form.categoryId}
                onChange={(e) => handleSubCategoryChange(e.target.value)}
                className={INPUT_CLASS}
              >
                <option value="">Select sub-category...</option>
                {groupedSubCategories.map(([groupLabel, choices]) => (
                  <optgroup key={groupLabel} label={groupLabel}>
                    {choices.map((choice) => (
                      <option key={choice.id} value={choice.id}>
                        {choice.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div>
              <span className={LABEL_CLASS}>Parent Category (Auto)</span>
              <div className="flex h-[38px] items-center justify-between rounded-md border border-border bg-surface/70 px-3 text-sm">
                {selectedSubCategory ? (
                  <>
                    <span className="truncate font-medium text-secondary">
                      {selectedSubCategory.parentPath}
                    </span>
                    <StatusBadge
                      value={
                        selectedSubCategory.rootSlug === "hardware"
                          ? "hardware"
                          : "software"
                      }
                    />
                  </>
                ) : (
                  <span className="text-text-muted/80">
                    Auto-filled from sub-category
                  </span>
                )}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="product-name" className={LABEL_CLASS}>
              Product Name *
            </label>
            <input
              id="product-name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={
                form.category === "software"
                  ? "e.g. Trading Management Software"
                  : "e.g. CCTV Camera"
              }
              className={INPUT_CLASS}
            />
            <p className="mt-1 text-[11px] text-text-muted">
              URL slug is automatically generated from the product name.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="product-image-url" className={LABEL_CLASS}>
                Image URL *
              </label>
              <input
                id="product-image-url"
                required
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="/assets/images/products/..."
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="product-image-alt" className={LABEL_CLASS}>
                Image Alt Text
              </label>
              <input
                id="product-image-alt"
                value={form.imageAlt}
                onChange={(e) => setForm({ ...form, imageAlt: e.target.value })}
                placeholder="Accessible description of the image"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label htmlFor="product-summary" className={LABEL_CLASS}>
              Summary *
            </label>
            <textarea
              id="product-summary"
              required
              rows={2}
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              placeholder="Short overview shown on product cards and detail pages"
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="product-features" className={LABEL_CLASS}>
                Key Features (one per line)
              </label>
              <textarea
                id="product-features"
                rows={4}
                value={form.featuresText}
                onChange={(e) =>
                  setForm({ ...form, featuresText: e.target.value })
                }
                placeholder={"Feature one\nFeature two\nFeature three"}
                className={INPUT_CLASS}
              />
            </div>
            <div className="space-y-4">
              <div>
                <label htmlFor="product-note" className={LABEL_CLASS}>
                  Note
                </label>
                <textarea
                  id="product-note"
                  rows={2}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Optional note or callout displayed on detail page"
                  className={INPUT_CLASS}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="product-order" className={LABEL_CLASS}>
                    Display Order
                  </label>
                  <input
                    id="product-order"
                    type="number"
                    min={0}
                    step={1}
                    value={form.order}
                    onChange={(e) =>
                      setForm({ ...form, order: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-secondary">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) =>
                        setForm({ ...form, isFeatured: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                    />
                    Featured
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Category-Specific Fields */}
          {form.category === "software" ? (
            <fieldset className="space-y-4 rounded-lg border border-accent/25 bg-accent-tint/30 p-4">
              <legend className="px-2 text-xs font-bold uppercase tracking-wider text-accent">
                Software Specifications
              </legend>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="product-version" className={LABEL_CLASS}>
                    Version
                  </label>
                  <input
                    id="product-version"
                    value={form.version}
                    onChange={(e) =>
                      setForm({ ...form, version: e.target.value })
                    }
                    placeholder="e.g. 10.0"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <span className={LABEL_CLASS}>Supported Platforms</span>
                  <div className="flex flex-wrap gap-3 pt-1.5">
                    {PLATFORM_OPTIONS.map((opt) => (
                      <label
                        key={opt.value}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-secondary"
                      >
                        <input
                          type="checkbox"
                          checked={form.platforms.includes(opt.value)}
                          onChange={() => togglePlatform(opt.value)}
                          className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                        />
                        {opt.label}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="product-download-url" className={LABEL_CLASS}>
                    Download / Utility URL
                  </label>
                  <input
                    id="product-download-url"
                    value={form.downloadUrl}
                    onChange={(e) =>
                      setForm({ ...form, downloadUrl: e.target.value })
                    }
                    placeholder="/utility or https://..."
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="product-demo-url" className={LABEL_CLASS}>
                    Demo URL
                  </label>
                  <input
                    id="product-demo-url"
                    value={form.demoUrl}
                    onChange={(e) =>
                      setForm({ ...form, demoUrl: e.target.value })
                    }
                    placeholder="https://demo.example.com"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="product-sysreq" className={LABEL_CLASS}>
                  System Requirements (one per line)
                </label>
                <textarea
                  id="product-sysreq"
                  rows={2}
                  value={form.systemRequirementsText}
                  onChange={(e) =>
                    setForm({ ...form, systemRequirementsText: e.target.value })
                  }
                  placeholder={"Windows 10 or later\n4 GB RAM"}
                  className={INPUT_CLASS}
                />
              </div>
            </fieldset>
          ) : (
            <fieldset className="space-y-4 rounded-lg border border-primary/25 bg-primary-tint/30 p-4">
              <legend className="px-2 text-xs font-bold uppercase tracking-wider text-primary">
                Hardware Specifications & Variants
              </legend>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="product-brand" className={LABEL_CLASS}>
                    Brand / Manufacturer
                  </label>
                  <input
                    id="product-brand"
                    value={form.brand}
                    onChange={(e) =>
                      setForm({ ...form, brand: e.target.value })
                    }
                    placeholder="e.g. Gtech Security"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="product-warranty" className={LABEL_CLASS}>
                    Warranty
                  </label>
                  <input
                    id="product-warranty"
                    value={form.warranty}
                    onChange={(e) =>
                      setForm({ ...form, warranty: e.target.value })
                    }
                    placeholder="e.g. 1 Year Local Warranty"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={LABEL_CLASS}>
                    Hardware Models / Variants ({form.variants.length})
                  </span>
                  <button
                    type="button"
                    onClick={addVariant}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-primary/30 bg-white px-2.5 py-1 text-xs font-semibold text-primary hover:bg-primary-tint"
                  >
                    <PlusIcon className="h-3.5 w-3.5" />
                    Add Variant
                  </button>
                </div>

                {form.variants.length === 0 ? (
                  <p className="rounded-md border border-dashed border-border bg-white/70 px-3 py-3 text-center text-xs text-text-muted">
                    No variants added yet. Add models like CCTV SKUs, DVR
                    channels, or power supply ratings.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {form.variants.map((variant, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-border bg-white p-3.5"
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-xs font-bold text-secondary">
                            Variant #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeVariant(idx)}
                            aria-label={`Remove variant ${idx + 1}`}
                            className="cursor-pointer rounded p-1 text-text-muted hover:bg-rose-50 hover:text-rose-600"
                          >
                            <TrashIcon className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div>
                            <label className={LABEL_CLASS}>Model Name *</label>
                            <input
                              required
                              value={variant.name}
                              onChange={(e) =>
                                updateVariant(idx, "name", e.target.value)
                              }
                              placeholder="e.g. ASM-AHD-WB13L2"
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div>
                            <label className={LABEL_CLASS}>SKU</label>
                            <input
                              value={variant.sku}
                              onChange={(e) =>
                                updateVariant(idx, "sku", e.target.value)
                              }
                              placeholder="Optional SKU"
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div>
                            <label className={LABEL_CLASS}>Image URL *</label>
                            <input
                              required
                              value={variant.imageUrl}
                              onChange={(e) =>
                                updateVariant(idx, "imageUrl", e.target.value)
                              }
                              placeholder="/assets/images/products/..."
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>
                        <div className="mt-3">
                          <label className={LABEL_CLASS}>
                            Specifications (one per line)
                          </label>
                          <textarea
                            rows={2}
                            value={variant.specsText}
                            onChange={(e) =>
                              updateVariant(idx, "specsText", e.target.value)
                            }
                            placeholder={"720P / 960P real-time\nAHD lossless"}
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </fieldset>
          )}

          {editing && editing.category !== form.category ? (
            <p className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              Switching category from{" "}
              <strong className="capitalize">{editing.category}</strong> to{" "}
              <strong className="capitalize">{form.category}</strong> will clear
              the previous category&apos;s specific fields on save.
            </p>
          ) : null}

          <div className="flex justify-end gap-2 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="cursor-pointer rounded-md border border-border bg-white px-4 py-2 text-xs font-semibold text-secondary hover:bg-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="cursor-pointer rounded-md bg-primary px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editing
                  ? "Save Changes"
                  : "Create Product"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteTarget?.name ?? ""}"? This action cannot be undone.`}
        confirmLabel="Delete Product"
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
