"use client";

import { useAdminAuth } from "../hooks/useAdminAuth";
import { OrganizationTab } from "./settings/OrganizationTab";

export function SettingsManager() {
  const { user } = useAdminAuth();
  const orgKey =
    typeof user?.organization === "object" && user.organization
      ? `${user.organization.id}:${user.organization.name}:${user.organization.code}:${user.organization.type}`
      : "no-org";

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-secondary">Organization</h2>
        <p className="text-sm text-text-muted">
          Manage your organization profile and details.
        </p>
      </div>

      <OrganizationTab key={orgKey} />
    </div>
  );
}
