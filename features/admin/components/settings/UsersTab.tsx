"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { PaginationMeta } from "@/services/api-client";
import { getApiErrorMessage } from "@/services/api-error";
import { settingsService } from "../../services/settings.service";
import type {
  OrganizationType,
  RecordStatus,
  UserRecord,
} from "../../types/admin.types";
import {
  EditIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  TrashIcon,
} from "../ui/AdminIcons";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import {
  EmptyState,
  getRecordId,
  INPUT_CLASS,
  LABEL_CLASS,
  LoadingRows,
} from "../ui/EmptyState";
import { Modal } from "../ui/Modal";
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

const ROLE_CODES = [
  "sub-admin",
  "vendor",
  "sub-vendor",
  "franchise",
  "sub-franchise",
  "supplier",
  "affiliate",
  "customer",
];

interface UserFormState {
  name: string;
  email: string;
  password: string;
  status: RecordStatus;
  roleCode: string;
  orgName: string;
  orgCode: string;
  orgType: OrganizationType;
}

const EMPTY_FORM: UserFormState = {
  name: "",
  email: "",
  password: "",
  status: "active",
  roleCode: "sub-admin",
  orgName: "",
  orgCode: "",
  orgType: "vendor",
};

export function UsersTab() {
  const toast = useToast();
  const [items, setItems] = useState<UserRecord[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(INITIAL_META);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RecordStatus | "">("");
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<UserRecord | null>(null);
  const [form, setForm] = useState<UserFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<UserRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  const loadUsers = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    settingsService
      .listUsers({
        page,
        limit: 10,
        search: search.trim() || undefined,
        status: statusFilter || undefined,
      })
      .then((result) => {
        if (!active) return;
        setItems(result.data);
        setMeta(result.meta);
      })
      .catch((err) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load users."));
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
    setForm(EMPTY_FORM);
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(user: UserRecord) {
    setEditing(user);
    const displayName =
      user.name ||
      user.party?.displayName ||
      (typeof user.partyId === "object" ? user.partyId?.displayName : "") ||
      "";
    setForm({
      name: displayName ?? "",
      email: user.email,
      password: "",
      status: user.status,
      roleCode: user.roles?.[0]?.rolecode ?? "",
      orgName: user.organization?.name ?? "",
      orgCode: user.organization?.code ?? "",
      orgType: user.organization?.type ?? "vendor",
    });
    setFormError(null);
    setModalOpen(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.email.trim()) {
      setFormError("Email is required.");
      return;
    }
    if (!editing && form.password.length < 8) {
      setFormError("Password must be at least 8 characters.");
      return;
    }

    setSaving(true);
    setFormError(null);
    try {
      const organization = form.orgName.trim()
        ? {
            name: form.orgName.trim(),
            code: form.orgCode.trim()
              ? form.orgCode.trim().toUpperCase()
              : undefined,
            type: form.orgType,
          }
        : undefined;

      if (editing) {
        await settingsService.updateUser(getRecordId(editing), {
          email: form.email.trim(),
          name: form.name.trim() || undefined,
          password: form.password || undefined,
          status: form.status,
          role: form.roleCode ? { roleCode: form.roleCode } : undefined,
          organization,
        });
        toast.success("User updated.");
      } else {
        await settingsService.createUser({
          email: form.email.trim(),
          password: form.password,
          name: form.name.trim() || undefined,
          role: form.roleCode ? { roleCode: form.roleCode } : undefined,
          organization,
        });
        toast.success("User created.");
      }
      setModalOpen(false);
      await loadUsers();
    } catch (err) {
      setFormError(getApiErrorMessage(err, "Unable to save user."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await settingsService.removeUser(getRecordId(deleteTarget));
      toast.success("User deleted.");
      setDeleteTarget(null);
      await loadUsers();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete user."));
    } finally {
      setDeleting(false);
    }
  }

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
            placeholder="Search users by email or ID..."
            className={`${INPUT_CLASS} pl-9`}
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            aria-label="Filter users by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as RecordStatus | "");
              setPage(1);
            }}
            className={`${INPUT_CLASS} w-auto`}
          >
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button
            type="button"
            onClick={loadUsers}
            aria-label="Refresh users"
            className="cursor-pointer rounded-md border border-border bg-white p-2 text-secondary hover:bg-surface"
          >
            <RefreshIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
          >
            <PlusIcon className="h-4 w-4" />
            Add User
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Role(s)</th>
              <th className="px-4 py-3">Organization</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <LoadingRows cols={5} />
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <EmptyState title="No users found" />
                </td>
              </tr>
            ) : (
              items.map((u) => (
                <tr key={getRecordId(u)} className="hover:bg-surface/50">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-secondary">
                      {u.name ||
                        u.party?.displayName ||
                        (typeof u.partyId === "object"
                          ? u.partyId?.displayName
                          : null) ||
                        u.email}
                    </p>
                    <p className="text-xs text-text-muted">
                      {u.email} · {u.id}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {u.roles && u.roles.length > 0 ? (
                        u.roles.map((r, i) => (
                          <StatusBadge
                            key={r.id || r._id || i}
                            value={r.rolecode || r.name || "role"}
                            tone="blue"
                          />
                        ))
                      ) : (
                        <span className="text-xs text-text-muted">—</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-secondary">
                    {u.organization?.name || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge value={u.status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(u)}
                        aria-label={`Edit ${u.email}`}
                        className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-primary-tint hover:text-primary"
                      >
                        <EditIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(u)}
                        aria-label={`Delete ${u.email}`}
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

      <Modal
        open={modalOpen}
        title={editing ? "Edit User" : "Create User"}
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="usr-name" className={LABEL_CLASS}>
                Full Name
              </label>
              <input
                id="usr-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="usr-email" className={LABEL_CLASS}>
                Email *
              </label>
              <input
                id="usr-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="usr-password" className={LABEL_CLASS}>
                {editing ? "New Password (optional)" : "Password *"}
              </label>
              <input
                id="usr-password"
                type="password"
                required={!editing}
                minLength={8}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Min 8 characters"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="usr-role" className={LABEL_CLASS}>
                Role
              </label>
              <select
                id="usr-role"
                value={form.roleCode}
                onChange={(e) => setForm({ ...form, roleCode: e.target.value })}
                className={INPUT_CLASS}
              >
                <option value="">Keep / Unassigned</option>
                {ROLE_CODES.map((rc) => (
                  <option key={rc} value={rc}>
                    {rc}
                  </option>
                ))}
              </select>
            </div>
            {editing ? (
              <div>
                <label htmlFor="usr-status" className={LABEL_CLASS}>
                  Status
                </label>
                <select
                  id="usr-status"
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value as RecordStatus })
                  }
                  className={INPUT_CLASS}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            ) : null}
          </div>

          <div className="rounded-lg border border-border bg-surface/60 p-4">
            <p className="mb-3 text-xs font-bold text-secondary">
              Linked Organization (optional)
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                aria-label="Organization name"
                placeholder="Organization Name"
                value={form.orgName}
                onChange={(e) => setForm({ ...form, orgName: e.target.value })}
                className={INPUT_CLASS}
              />
              <input
                aria-label="Organization code"
                placeholder="Code (e.g. ACME)"
                value={form.orgCode}
                onChange={(e) =>
                  setForm({ ...form, orgCode: e.target.value.toUpperCase() })
                }
                className={INPUT_CLASS}
              />
              <select
                aria-label="Organization type"
                value={form.orgType}
                onChange={(e) =>
                  setForm({
                    ...form,
                    orgType: e.target.value as OrganizationType,
                  })
                }
                className={INPUT_CLASS}
              >
                <option value="super-admin">Super Admin</option>
                <option value="vendor">Vendor</option>
                <option value="franchise">Franchise</option>
              </select>
            </div>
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
              {saving ? "Saving..." : editing ? "Save Changes" : "Create User"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete User"
        message={`Delete user "${deleteTarget?.email ?? ""}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
