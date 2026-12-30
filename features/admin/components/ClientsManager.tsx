"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import { ExternalLinkIcon } from "@/components/shared/Icons";
import type { PaginationMeta } from "@/services/api-client";
import { getApiErrorMessage } from "@/services/api-error";
import {
  MAX_PHONE_LENGTH,
  normalizePhoneAuto,
  PHONE_VALIDATION_MESSAGE,
  sanitizePhoneInput,
} from "@/utils/phone";
import { clientsService } from "../services/clients.service";
import type {
  ClientPayload,
  ClientRecord,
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

const INDUSTRY_SUGGESTIONS = [
  "IT",
  "Education",
  "Healthcare",
  "Retail",
  "Manufacturing",
  "Finance",
  "Hospitality",
  "Real Estate",
  "Logistics",
];

interface ClientFormState {
  name: string;
  logo: string;
  website: string;
  industry: string;
  description: string;
  contactPerson: string;
  email: string;
  phone: string;
  country: string;
}

const EMPTY_FORM: ClientFormState = {
  name: "",
  logo: "",
  website: "",
  industry: "",
  description: "",
  contactPerson: "",
  email: "",
  phone: "",
  country: "",
};

function previewSlug(value: string): string {
  const slug = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return slug || "item";
}

export function ClientsManager() {
  const toast = useToast();
  const [items, setItems] = useState<ClientRecord[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(INITIAL_META);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [industryFilter, setIndustryFilter] = useState("");
  const [countryFilter, setCountryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<RecordStatus | "">("");
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ClientRecord | null>(null);
  const [form, setForm] = useState<ClientFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<ClientRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  const detectedPhone = useMemo(
    () => normalizePhoneAuto(form.phone),
    [form.phone],
  );

  const loadClients = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    clientsService
      .listAdmin({
        page,
        limit: 10,
        search: search.trim() || undefined,
        industry: industryFilter.trim() || undefined,
        country: countryFilter.trim() || undefined,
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
          toast.error(getApiErrorMessage(err, "Failed to load clients."));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, search, industryFilter, countryFilter, statusFilter, reloadKey, toast]);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(item: ClientRecord) {
    setEditing(item);
    setForm({
      name: item.name,
      logo: item.logo ?? "",
      website: item.website ?? "",
      industry: item.industry ?? "",
      description: item.description ?? "",
      contactPerson: item.contactPerson ?? "",
      email: item.email ?? "",
      phone: item.phone ?? "",
      country: item.country ?? "",
    });
    setFormError(null);
    setModalOpen(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim()) {
      setFormError("Client / company name is required.");
      return;
    }

    const rawPhone = form.phone.trim();
    if (rawPhone && !detectedPhone.isValid) {
      setFormError(PHONE_VALIDATION_MESSAGE);
      return;
    }

    const payload: ClientPayload = {
      name: form.name.trim(),
      logo: form.logo.trim() || undefined,
      website: form.website.trim() || undefined,
      industry: form.industry.trim() || undefined,
      description: form.description.trim() || undefined,
      contactPerson: form.contactPerson.trim() || undefined,
      email: form.email.trim() || undefined,
      phone: rawPhone ? detectedPhone.e164 : undefined,
      country: form.country.trim() || undefined,
    };

    setSaving(true);
    setFormError(null);
    try {
      if (editing) {
        await clientsService.update(getRecordId(editing), payload);
        toast.success("Client updated.");
      } else {
        await clientsService.create(payload);
        toast.success("Client created.");
      }
      setModalOpen(false);
      loadClients();
    } catch (err) {
      setFormError(getApiErrorMessage(err, "Failed to save client."));
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(item: ClientRecord) {
    const nextStatus: RecordStatus =
      item.status === "active" ? "inactive" : "active";
    try {
      await clientsService.update(getRecordId(item), { status: nextStatus });
      toast.success(`Client marked as ${nextStatus}.`);
      loadClients();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update client status."));
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await clientsService.remove(getRecordId(deleteTarget));
      toast.success("Client deleted.");
      setDeleteTarget(null);
      loadClients();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete client."));
    } finally {
      setDeleting(false);
    }
  }

  const effectiveSlug = form.name.trim() ? previewSlug(form.name) : "";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-secondary">Clients</h2>
          <p className="text-sm text-text-muted">
            Manage client profiles, logos, industries, contacts, and visibility.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadClients}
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
            Add Client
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
              placeholder="Search by name, slug, contact, email, or phone..."
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>
          <input
            type="text"
            aria-label="Filter by industry"
            value={industryFilter}
            onChange={(e) => {
              setIndustryFilter(e.target.value);
              setPage(1);
            }}
            placeholder="Industry"
            list="client-industry-suggestions"
            className={`${INPUT_CLASS} w-full sm:w-36`}
          />
          <input
            type="text"
            aria-label="Filter by country"
            value={countryFilter}
            onChange={(e) => {
              setCountryFilter(e.target.value);
              setPage(1);
            }}
            placeholder="Country"
            className={`${INPUT_CLASS} w-full sm:w-36`}
          />
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as RecordStatus | "");
              setPage(1);
            }}
            className={`${INPUT_CLASS} w-auto min-w-[130px]`}
          >
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <datalist id="client-industry-suggestions">
          {INDUSTRY_SUGGESTIONS.map((industry) => (
            <option key={industry} value={industry} />
          ))}
        </datalist>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              <tr>
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">Industry & Country</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Links</th>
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
                      title="No clients found"
                      description="Add client profiles to display them on the clientele page and home marquee."
                    />
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={getRecordId(item)} className="hover:bg-surface/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {item.logo ? (
                          <div className="flex h-10 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white px-1.5 py-1">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.logo}
                              alt={item.name}
                              className="h-full w-auto max-w-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-tint text-xs font-bold text-primary uppercase">
                            {item.name.slice(0, 1)}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-secondary">
                            {item.name}
                          </p>
                          <p className="truncate text-xs text-text-muted">
                            /{item.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs font-medium text-secondary">
                        {item.industry || "—"}
                      </p>
                      <p className="text-xs text-text-muted">
                        {item.country || "—"}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs font-medium text-secondary">
                        {item.contactPerson || "—"}
                      </p>
                      <p className="text-xs text-text-muted">
                        {item.email || item.phone || "—"}
                      </p>
                      {item.email && item.phone ? (
                        <p className="text-[11px] text-text-muted">
                          {item.phone}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {item.website ? (
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                        >
                          Website
                          <ExternalLinkIcon className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-text-muted">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => toggleStatus(item)}
                        title="Click to toggle active/inactive"
                        className="cursor-pointer"
                      >
                        <StatusBadge value={item.status} />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          aria-label={`Edit client ${item.name}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-primary-tint hover:text-primary"
                        >
                          <EditIcon className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Delete client ${item.name}`}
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
        title={editing ? "Edit Client" : "Add Client"}
        onClose={() => setModalOpen(false)}
        maxWidthClass="max-w-2xl"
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
            <label htmlFor="clt-name" className={LABEL_CLASS}>
              Client / Company Name *
            </label>
            <input
              id="clt-name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Acme Corporation"
              className={INPUT_CLASS}
            />
            {effectiveSlug ? (
              <p className="mt-1 text-[11px] text-text-muted">
                Auto-generated slug:{" "}
                <span className="font-mono">{effectiveSlug}</span>
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="clt-industry" className={LABEL_CLASS}>
                Industry
              </label>
              <input
                id="clt-industry"
                value={form.industry}
                onChange={(e) => setForm({ ...form, industry: e.target.value })}
                placeholder="IT, Education, Healthcare..."
                list="client-industry-suggestions"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="clt-country" className={LABEL_CLASS}>
                Country
              </label>
              <input
                id="clt-country"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                placeholder="India"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label htmlFor="clt-logo" className={LABEL_CLASS}>
              Logo URL / Asset Path
            </label>
            <input
              id="clt-logo"
              value={form.logo}
              onChange={(e) => setForm({ ...form, logo: e.target.value })}
              placeholder="https://cdn.example.com/logo.png or /assets/images/..."
              className={INPUT_CLASS}
            />
          </div>

          {form.logo.trim() ? (
            <div className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3">
              <div className="flex h-12 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-white p-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={form.logo.trim()}
                  alt={form.name || "Logo preview"}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <span className="text-xs text-text-muted">
                Logo preview (uncropped fit)
              </span>
            </div>
          ) : null}

          <div>
            <label htmlFor="clt-website" className={LABEL_CLASS}>
              Official Website
            </label>
            <input
              id="clt-website"
              type="url"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              placeholder="https://www.acme.com"
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="clt-contact-person" className={LABEL_CLASS}>
                Contact Person
              </label>
              <input
                id="clt-contact-person"
                value={form.contactPerson}
                onChange={(e) =>
                  setForm({ ...form, contactPerson: e.target.value })
                }
                placeholder="Rahul Sharma"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="clt-email" className={LABEL_CLASS}>
                Contact Email
              </label>
              <input
                id="clt-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="contact@acme.com"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="clt-phone" className={LABEL_CLASS}>
                Phone
              </label>
              <div className="relative">
                <input
                  id="clt-phone"
                  type="tel"
                  inputMode="tel"
                  maxLength={MAX_PHONE_LENGTH}
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: sanitizePhoneInput(e.target.value),
                    })
                  }
                  placeholder="9303707049"
                  className={`${INPUT_CLASS} ${detectedPhone.country ? "pr-20" : ""}`}
                />
                {detectedPhone.country ? (
                  <span
                    aria-label={`Detected country ${detectedPhone.country.country}`}
                    className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full bg-primary-tint px-2 py-0.5 text-[10px] font-semibold text-primary"
                  >
                    {detectedPhone.country.label} +{detectedPhone.country.code}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-[11px] text-text-muted">
                {detectedPhone.country && detectedPhone.isValid ? (
                  <>
                    Detected:{" "}
                    <span className="font-semibold text-secondary">
                      {detectedPhone.country.country}
                    </span>{" "}
                    <span className="font-mono">({detectedPhone.e164})</span>
                  </>
                ) : (
                  "Country code is auto-detected (defaults to India +91)."
                )}
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="clt-description" className={LABEL_CLASS}>
              Short Description
            </label>
            <textarea
              id="clt-description"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Brief summary about the client or engagement..."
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
              {saving ? "Saving..." : editing ? "Save Changes" : "Add Client"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Client"
        message={`Delete client "${deleteTarget?.name ?? ""}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
