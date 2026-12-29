import { apiList, apiRequest } from "@/services/api-client";
import type {
  CreateUserPayload,
  ListResult,
  OrganizationRecord,
  OrganizationType,
  PartyRecord,
  PolicyPayload,
  PolicyRecord,
  RecordStatus,
  RolePayload,
  RoleRecord,
  UpdateUserPayload,
  UserRecord,
} from "../types/admin.types";

export interface CommonListQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: RecordStatus | "";
  orderBy?: "asc" | "desc";
}

export const settingsService = {
  /* Organizations (read-only list/get; updates flow via /auth/me or /users/:id) */
  listOrganizations(
    query: CommonListQuery & { type?: OrganizationType | "" } = {},
  ): Promise<ListResult<OrganizationRecord>> {
    return apiList<OrganizationRecord>("/organizations", {
      query: { ...query },
    });
  },

  getOrganization(id: string): Promise<OrganizationRecord> {
    return apiRequest<OrganizationRecord>(
      `/organizations/${encodeURIComponent(id)}`,
    );
  },

  /* Users */
  listUsers(query: CommonListQuery = {}): Promise<ListResult<UserRecord>> {
    return apiList<UserRecord>("/users", { query: { ...query } });
  },

  createUser(payload: CreateUserPayload): Promise<UserRecord> {
    return apiRequest<UserRecord>("/users", {
      method: "POST",
      body: payload,
    });
  },

  updateUser(id: string, payload: UpdateUserPayload): Promise<UserRecord> {
    return apiRequest<UserRecord>(`/users/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: payload,
    });
  },

  removeUser(id: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/users/${encodeURIComponent(id)}`,
      { method: "DELETE" },
    );
  },

  /* Roles */
  listRoles(
    query: CommonListQuery & { roleCode?: string } = {},
  ): Promise<ListResult<RoleRecord>> {
    return apiList<RoleRecord>("/roles", { query: { ...query } });
  },

  createRole(payload: RolePayload): Promise<RoleRecord> {
    return apiRequest<RoleRecord>("/roles", {
      method: "POST",
      body: payload,
    });
  },

  updateRole(
    id: string,
    payload: Partial<RolePayload> & { status?: RecordStatus },
  ): Promise<RoleRecord> {
    return apiRequest<RoleRecord>(`/roles/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: payload,
    });
  },

  removeRole(id: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/roles/${encodeURIComponent(id)}`,
      { method: "DELETE" },
    );
  },

  /* Policies */
  listPolicies(query: CommonListQuery = {}): Promise<ListResult<PolicyRecord>> {
    return apiList<PolicyRecord>("/policies", { query: { ...query } });
  },

  createPolicy(payload: PolicyPayload): Promise<PolicyRecord> {
    return apiRequest<PolicyRecord>("/policies", {
      method: "POST",
      body: payload,
    });
  },

  updatePolicy(
    id: string,
    payload: Partial<PolicyPayload> & { status?: RecordStatus },
  ): Promise<PolicyRecord> {
    return apiRequest<PolicyRecord>(`/policies/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: payload,
    });
  },

  removePolicy(id: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/policies/${encodeURIComponent(id)}`,
      { method: "DELETE" },
    );
  },

  /* Parties */
  listParties(query: CommonListQuery = {}): Promise<ListResult<PartyRecord>> {
    return apiList<PartyRecord>("/parties", { query: { ...query } });
  },
};
