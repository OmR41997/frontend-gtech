import { apiList, apiRequest } from "@/services/api-client";
import type {
  ClientPayload,
  ClientRecord,
  ListResult,
  RecordStatus,
} from "../types/admin.types";

export interface ClientQuery {
  page?: number;
  limit?: number;
  search?: string;
  industry?: string;
  country?: string;
  status?: RecordStatus | "";
  sortBy?:
    | "name"
    | "industry"
    | "country"
    | "status"
    | "createdAt"
    | "updatedAt";
  orderBy?: "asc" | "desc";
}

export const clientsService = {
  listPublic(query: ClientQuery = {}): Promise<ListResult<ClientRecord>> {
    return apiList<ClientRecord>("/clients", {
      query: { ...query },
      auth: false,
      skipRefresh: true,
    });
  },

  getPublic(idOrSlug: string): Promise<ClientRecord> {
    return apiRequest<ClientRecord>(
      `/clients/${encodeURIComponent(idOrSlug)}`,
      {
        auth: false,
        skipRefresh: true,
      },
    );
  },

  listAdmin(query: ClientQuery = {}): Promise<ListResult<ClientRecord>> {
    return apiList<ClientRecord>("/clients/admin", { query: { ...query } });
  },

  getAdmin(idOrSlug: string): Promise<ClientRecord> {
    return apiRequest<ClientRecord>(
      `/clients/admin/${encodeURIComponent(idOrSlug)}`,
    );
  },

  create(payload: ClientPayload): Promise<ClientRecord> {
    return apiRequest<ClientRecord>("/clients", {
      method: "POST",
      body: payload,
    });
  },

  update(
    idOrSlug: string,
    payload: Partial<ClientPayload>,
  ): Promise<ClientRecord> {
    return apiRequest<ClientRecord>(
      `/clients/${encodeURIComponent(idOrSlug)}`,
      {
        method: "PATCH",
        body: payload,
      },
    );
  },

  remove(idOrSlug: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/clients/${encodeURIComponent(idOrSlug)}`,
      { method: "DELETE" },
    );
  },
};
