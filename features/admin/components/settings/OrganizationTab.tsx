"use client";

import { useState, type FormEvent } from "react";
import { getApiErrorMessage } from "@/services/api-error";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { authService } from "../../services/auth.service";
import type { OrganizationType } from "../../types/admin.types";
import { BuildingIcon } from "../ui/AdminIcons";
import { INPUT_CLASS, LABEL_CLASS } from "../ui/EmptyState";
import { StatusBadge } from "../ui/StatusBadge";
import { useToast } from "../ui/Toast";

export function OrganizationTab() {
  const { user, refreshProfile } = useAdminAuth();
  const toast = useToast();

  const linkedOrg =
    typeof user?.organization === "object" && user.organization !== null
      ? user.organization
      : null;

  const [orgName, setOrgName] = useState(linkedOrg?.name ?? "");
  const [orgCode, setOrgCode] = useState(linkedOrg?.code ?? "");
  const [orgType, setOrgType] = useState<OrganizationType>(
    linkedOrg?.type ?? "super-admin",
  );
  const [savingOrg, setSavingOrg] = useState(false);

  async function handleSaveMyOrg(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!orgName.trim()) {
      toast.error("Organization name is required.");
      return;
    }
    setSavingOrg(true);
    try {
      await authService.updateMe({
        organization: {
          name: orgName.trim(),
          code: orgCode.trim() ? orgCode.trim().toUpperCase() : undefined,
          type: orgType,
        },
      });
      await refreshProfile();
      toast.success("Organization details saved.");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to save organization."));
    } finally {
      setSavingOrg(false);
    }
  }

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-white shadow-2xs">
      {/* Clean Organization Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-surface/60 px-6 py-5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary-tint text-primary">
            <BuildingIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-secondary">
              {linkedOrg?.name || "Organization Profile"}
            </h3>
            <p className="text-xs text-text-muted">
              {linkedOrg ? (
                <span className="font-mono">
                  {linkedOrg.code} · {linkedOrg.id}
                </span>
              ) : (
                "No organization linked yet. Fill in the details below to create one."
              )}
            </p>
          </div>
        </div>

        {linkedOrg ? <StatusBadge value={linkedOrg.type} /> : null}
      </div>

      {/* Organization Form */}
      <form onSubmit={handleSaveMyOrg} className="space-y-5 p-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <label htmlFor="org-name" className={LABEL_CLASS}>
              Organization Name *
            </label>
            <input
              id="org-name"
              required
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              placeholder="Gtech It World"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="org-code" className={LABEL_CLASS}>
              Organization Code
            </label>
            <input
              id="org-code"
              value={orgCode}
              onChange={(e) => setOrgCode(e.target.value.toUpperCase())}
              placeholder="GTECH_IT"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="org-type" className={LABEL_CLASS}>
              Organization Type
            </label>
            <select
              id="org-type"
              value={orgType}
              onChange={(e) => setOrgType(e.target.value as OrganizationType)}
              className={INPUT_CLASS}
            >
              <option value="super-admin">Super Admin</option>
              <option value="vendor">Vendor</option>
              <option value="franchise">Franchise</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
          <p className="text-xs text-text-muted">
            Updates are saved to your account via{" "}
            <code className="rounded bg-surface px-1.5 py-0.5 text-[11px] font-medium text-secondary">
              PATCH /auth/me
            </code>
            .
          </p>
          <button
            type="submit"
            disabled={savingOrg}
            className="cursor-pointer rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
          >
            {savingOrg
              ? "Saving..."
              : linkedOrg
                ? "Save Changes"
                : "Create Organization"}
          </button>
        </div>
      </form>
    </section>
  );
}
