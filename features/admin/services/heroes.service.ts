import { apiList, apiRequest } from "@/services/api-client";
import type {
  HeroPayload,
  HeroRecord,
  ListResult,
  RecordStatus,
} from "../types/admin.types";

export interface HeroQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: RecordStatus | "";
  sortBy?: "order" | "title" | "status" | "createdAt" | "updatedAt";
  orderBy?: "asc" | "desc";
}

export const heroesService = {
  listPublic(query: HeroQuery = {}): Promise<ListResult<HeroRecord>> {
    return apiList<HeroRecord>("/heroes", {
      query: { ...query },
      auth: false,
      skipRefresh: true,
    });
  },

  listAdmin(query: HeroQuery = {}): Promise<ListResult<HeroRecord>> {
    return apiList<HeroRecord>("/heroes/admin", { query: { ...query } });
  },

  getAdmin(id: string): Promise<HeroRecord> {
    return apiRequest<HeroRecord>(`/heroes/admin/${encodeURIComponent(id)}`);
  },

  create(payload: HeroPayload): Promise<HeroRecord> {
    return apiRequest<HeroRecord>("/heroes", {
      method: "POST",
      body: payload,
    });
  },

  update(id: string, payload: Partial<HeroPayload>): Promise<HeroRecord> {
    return apiRequest<HeroRecord>(`/heroes/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: payload,
    });
  },

  remove(id: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/heroes/${encodeURIComponent(id)}`,
      { method: "DELETE" },
    );
  },
};
