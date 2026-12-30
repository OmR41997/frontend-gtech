"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { PaginationMeta } from "@/services/api-client";
import { getApiErrorMessage } from "@/services/api-error";
import { settingsService } from "../../services/settings.service";
import {
  APP_MODULES,
  type AppModuleKey,
  type CrudAction,
  type PermissionMatrixEntry,
  type PermissionScope,
  type RecordStatus,
  type RoleRecord,
} from "../../types/admin.types";
import {
  EditIcon,
  PlusIcon,
  RefreshIcon,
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
import { formatLabel, StatusBadge } from "../ui/StatusBadge";
import { useToast } from "../ui/Toast";

const ACTIONS: CrudAction[] = ["create", "read", "update", "delete", "export"];
const ROLE_CODES = [
  "sub-admin",
  "supplier",
  "vendor",
  "sub-vendor",
  "franchise",
  "sub-franchise",
  "affiliate",
  "customer",
];

const INITIAL_META: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
  hasNextPage: false,
  hasPrevPage: false,
};

export function RolesTab() {
  const toast = useToast();
  const [items, setItems] = useState<RoleRecord[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(INITIAL_META);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<RoleRecord | null>(null);
  const [name, setName] = useState("");
  const [roleCode, setRoleCode] = useState("sub-admin");
  const [matrix, setMatrix] = useState<Record<string, PermissionMatrixEntry>>(
    {},
  );
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<RoleRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  const loadRoles = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    settingsService
      .listRoles({ page, limit: 10 })
      .then((result) => {
        if (!active) return;
        setItems(result.data);
        setMeta(result.meta);
      })
      .catch((err) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load roles."));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, reloadKey, toast]);

  function openCreate() {
    setEditing(null);
    setName("");
    setRoleCode("sub-admin");
    setMatrix({});
    setModalOpen(true);
  }

  function openEdit(role: RoleRecord) {
    setEditing(role);
    setName(role.name);
    setRoleCode(role.rolecode);
    const map: Record<string, PermissionMatrixEntry> = {};
    (role.permissionMatrix ?? []).forEach((entry) => {
      map[entry.module] = { ...entry, actions: [...entry.actions] };
    });
    setMatrix(map);
    setModalOpen(true);
  }

  function toggleAction(mod: AppModuleKey, action: CrudAction) {
    setMatrix((prev) => {
      const current = prev[mod] ?? {
        module: mod,
        actions: [],
        scope: "all" as PermissionScope,
      };
      const exists = current.actions.includes(action);
      const nextActions = exists
        ? current.actions.filter((a) => a !== action)
        : [...current.actions, action];
      const next = { ...prev };
      if (nextActions.length === 0) {
        delete next[mod];
      } else {
        next[mod] = { ...current, actions: nextActions };
      }
      return next;
    });
  }

  function setScope(mod: AppModuleKey, scope: PermissionScope) {
    setMatrix((prev) => {
      if (!prev[mod]) return prev;
      return { ...prev, [mod]: { ...prev[mod], scope } };
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const permissionMatrix = Object.values(matrix);
    setSaving(true);
    try {
      if (editing) {
        await settingsService.updateRole(getRecordId(editing), {
          name: name.trim(),
          permissionMatrix,
        });
        toast.success("Role updated.");
      } else {
        await settingsService.createRole({
          name: name.trim(),
          roleCode,
          permissionMatrix,
        });
        toast.success("Role created.");
      }
      setModalOpen(false);
      await loadRoles();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Unable to save role."));
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(role: RoleRecord) {
    const nextStatus: RecordStatus =
      role.status === "active" ? "inactive" : "active";
    try {
      await settingsService.updateRole(getRecordId(role), {
        status: nextStatus,
      });
      toast.success(`Role marked as ${nextStatus}.`);
      await loadRoles();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Unable to update role status."));
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await settingsService.removeRole(getRecordId(deleteTarget));
      toast.success("Role deleted.");
      setDeleteTarget(null);
      await loadRoles();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete role."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-border p-4">
        <div>
          <h3 className="text-sm font-bold text-secondary">RBAC Roles</h3>
          <p className="text-xs text-text-muted">
            Configure module permissions and access scopes.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadRoles}
            aria-label="Refresh roles"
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
            New Role
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            <tr>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Permissions</th>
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
                  <EmptyState title="No roles found" />
                </td>
              </tr>
            ) : (
              items.map((role) => (
                <tr key={getRecordId(role)} className="hover:bg-surface/50">
                  <td className="px-4 py-3 font-semibold text-secondary">
                    {role.name}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-text-muted">
                    {role.rolecode}
                  </td>
                  <td className="px-4 py-3 text-xs text-secondary">
                    {role.permissionMatrix?.length ?? 0} module(s)
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleStatus(role)}
                      title="Click to toggle active/inactive"
                      className="cursor-pointer"
                    >
                      <StatusBadge value={role.status} />
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(role)}
                        aria-label={`Edit ${role.name}`}
                        className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-primary-tint hover:text-primary"
                      >
                        <EditIcon className="h-4 w-4" />
                      </button>
                      {role.rolecode !== "super-admin" ? (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(role)}
                          aria-label={`Delete ${role.name}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-rose-50 hover:text-rose-600"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      ) : null}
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
        title={editing ? `Edit Role: ${editing.name}` : "Create Role"}
        onClose={() => setModalOpen(false)}
        maxWidthClass="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="role-name" className={LABEL_CLASS}>
                Role Name *
              </label>
              <input
                id="role-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="role-code" className={LABEL_CLASS}>
                Role Code
              </label>
              <select
                id="role-code"
                disabled={Boolean(editing)}
                value={roleCode}
                onChange={(e) => setRoleCode(e.target.value)}
                className={INPUT_CLASS}
              >
                {ROLE_CODES.map((rc) => (
                  <option key={rc} value={rc}>
                    {rc}
                  </option>
                ))}
                {editing && !ROLE_CODES.includes(editing.rolecode) ? (
                  <option value={editing.rolecode}>{editing.rolecode}</option>
                ) : null}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead className="bg-surface text-[11px] font-semibold uppercase text-text-muted">
                <tr>
                  <th className="px-3 py-2.5">Module</th>
                  {ACTIONS.map((action) => (
                    <th key={action} className="px-2 py-2.5 text-center">
                      {formatLabel(action)}
                    </th>
                  ))}
                  <th className="px-3 py-2.5">Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {APP_MODULES.map((mod) => {
                  const entry = matrix[mod];
                  return (
                    <tr key={mod}>
                      <td className="px-3 py-2 font-semibold text-secondary">
                        {formatLabel(mod)}
                      </td>
                      {ACTIONS.map((action) => (
                        <td key={action} className="px-2 py-2 text-center">
                          <input
                            type="checkbox"
                            aria-label={`${mod} ${action}`}
                            checked={entry?.actions.includes(action) ?? false}
                            onChange={() => toggleAction(mod, action)}
                            className="h-4 w-4 cursor-pointer accent-primary"
                          />
                        </td>
                      ))}
                      <td className="px-3 py-2">
                        <select
                          aria-label={`${mod} scope`}
                          disabled={!entry}
                          value={entry?.scope ?? "all"}
                          onChange={(e) =>
                            setScope(mod, e.target.value as PermissionScope)
                          }
                          className="rounded border border-border bg-white px-2 py-1 text-xs disabled:opacity-40"
                        >
                          <option value="all">All</option>
                          <option value="organization">Organization</option>
                          <option value="own">Own</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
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
              {saving ? "Saving..." : editing ? "Save Changes" : "Create Role"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Role"
        message={`Delete role "${deleteTarget?.name ?? ""}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
