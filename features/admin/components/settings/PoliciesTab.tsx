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
  type PolicyRecord,
  type RecordStatus,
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
const INITIAL_META: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
  hasNextPage: false,
  hasPrevPage: false,
};

export function PoliciesTab() {
  const toast = useToast();
  const [items, setItems] = useState<PolicyRecord[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(INITIAL_META);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PolicyRecord | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<RecordStatus>("active");
  const [matrix, setMatrix] = useState<Record<string, PermissionMatrixEntry>>(
    {},
  );
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<PolicyRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [reloadKey, setReloadKey] = useState(0);

  const loadPolicies = useCallback(() => {
    setLoading(true);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    settingsService
      .listPolicies({ page, limit: 10 })
      .then((result) => {
        if (!active) return;
        setItems(result.data);
        setMeta(result.meta);
      })
      .catch((err) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load policies."));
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
    setDescription("");
    setStatus("active");
    setMatrix({
      inquiries: { module: "inquiries", actions: ["read"], scope: "all" },
    });
    setModalOpen(true);
  }

  function openEdit(policy: PolicyRecord) {
    setEditing(policy);
    setName(policy.name);
    setDescription(policy.description ?? "");
    setStatus(policy.status);
    const map: Record<string, PermissionMatrixEntry> = {};
    (policy.permissions ?? []).forEach((entry) => {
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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const permissions = Object.values(matrix);
    if (permissions.length === 0) {
      toast.error("Select at least one module permission.");
      return;
    }
    setSaving(true);
    try {
      if (editing) {
        await settingsService.updatePolicy(getRecordId(editing), {
          name: name.trim(),
          description: description.trim() || undefined,
          status,
          permissions,
        });
        toast.success("Policy updated.");
      } else {
        await settingsService.createPolicy({
          name: name.trim(),
          description: description.trim() || undefined,
          permissions,
        });
        toast.success("Policy created.");
      }
      setModalOpen(false);
      await loadPolicies();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Unable to save policy."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await settingsService.removePolicy(getRecordId(deleteTarget));
      toast.success("Policy deleted.");
      setDeleteTarget(null);
      await loadPolicies();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete policy."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-border p-4">
        <div>
          <h3 className="text-sm font-bold text-secondary">RBAC Policies</h3>
          <p className="text-xs text-text-muted">
            Reusable permission bundles assignable to roles and organizations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadPolicies}
            aria-label="Refresh policies"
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
            New Policy
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[660px] text-left text-sm">
          <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            <tr>
              <th className="px-4 py-3">Policy</th>
              <th className="px-4 py-3">Permissions</th>
              <th className="px-4 py-3">Status</th>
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
                    title="No policies created yet"
                    description="Create reusable RBAC policies to attach to roles or organization boundaries."
                  />
                </td>
              </tr>
            ) : (
              items.map((policy) => (
                <tr key={getRecordId(policy)} className="hover:bg-surface/50">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-secondary">
                      {policy.name}
                    </p>
                    <p className="text-xs text-text-muted">
                      {policy.description || policy.id}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-xs text-secondary">
                    {policy.permissions?.length ?? 0} module(s)
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge value={policy.status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(policy)}
                        aria-label={`Edit ${policy.name}`}
                        className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-primary-tint hover:text-primary"
                      >
                        <EditIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(policy)}
                        aria-label={`Delete ${policy.name}`}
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
        title={editing ? `Edit Policy: ${editing.name}` : "Create Policy"}
        onClose={() => setModalOpen(false)}
        maxWidthClass="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="pol-name" className={LABEL_CLASS}>
                Policy Name *
              </label>
              <input
                id="pol-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            {editing ? (
              <div>
                <label htmlFor="pol-status" className={LABEL_CLASS}>
                  Status
                </label>
                <select
                  id="pol-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as RecordStatus)}
                  className={INPUT_CLASS}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            ) : null}
          </div>

          <div>
            <label htmlFor="pol-desc" className={LABEL_CLASS}>
              Description
            </label>
            <input
              id="pol-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>

          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead className="bg-surface text-[11px] font-semibold uppercase text-text-muted">
                <tr>
                  <th className="px-3 py-2.5">Module</th>
                  {ACTIONS.map((action) => (
                    <th key={action} className="px-2 py-2.5 text-center">
                      {formatLabel(action)}
                    </th>
                  ))}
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
              {saving ? "Saving..." : editing ? "Save Changes" : "Create Policy"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Policy"
        message={`Delete policy "${deleteTarget?.name ?? ""}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
